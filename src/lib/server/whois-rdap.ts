import { resolveNs } from 'node:dns/promises';
import { isIP } from 'node:net';
import { isCnDomain, normalizeDomain } from './net-utils';
import { BROWSER_UA, FetchPublicError } from './fetch-public';
import { isBlockedIp } from './ssrf';

export interface WhoisResult {
  domain: string;
  punycode: string;
  unicodeName?: string;
  registrar: string;
  registrarEmail?: string;
  status: string[];
  nameservers: string[];
  dnsNameservers: string[];
  created?: string;
  updated?: string;
  expiry?: string;
  dnssec?: boolean;
  rdapHost?: string;
  notice?: string;
}

const RDAP_TIMEOUT_MS = 8000;

export async function lookupWhois(input: string): Promise<WhoisResult> {
  const domain = normalizeDomain(input);
  const punycode = domain;
  const started = Date.now();

  const endpoints = buildRdapEndpoints(domain);
  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    const remaining = RDAP_TIMEOUT_MS - (Date.now() - started);
    if (remaining < 600) break;
    const budget = endpoint.includes('cnnic.cn') ? Math.min(2000, remaining) : Math.min(6000, remaining);
    try {
      const rdap = await fetchRdap(endpoint, budget);
      if (!rdap) continue;
      const parsed = parseRdap(domain, punycode, rdap, endpoint);
      const related = await maybeFollowRegistrar(rdap, Math.min(4000, remaining - 200));
      if (related) {
        mergeRegistrar(parsed, related);
      }
      parsed.dnsNameservers = await lookupNs(domain);
      if (!parsed.registrar && isCnDomain(domain)) {
        parsed.notice = '.cn 注册局 RDAP 当前不可用或未返回注册商，以下信息可能不完整。';
      }
      return parsed;
    } catch (err) {
      lastError = err;
    }
  }

  const dnsNameservers = await lookupNs(domain);
  if (dnsNameservers.length > 0) {
    return {
      domain,
      punycode,
      registrar: '',
      status: [],
      nameservers: [],
      dnsNameservers,
      notice: isCnDomain(domain)
        ? '该 .cn 域名暂无可用的公开 RDAP 服务（CNNIC 未加入 IANA bootstrap）。已回退为当前 DNS NS 记录。'
        : 'RDAP 查询失败，已回退为当前 DNS NS 记录。',
    };
  }

  throw new FetchPublicError(
    'UPSTREAM_ERROR',
    isCnDomain(domain)
      ? '该 .cn 域名暂无可用的公开 RDAP，且 DNS NS 查询失败'
      : lastError instanceof Error
        ? lastError.message
        : '该后缀暂不支持 RDAP，且无法查询 WHOIS',
  );
}

function buildRdapEndpoints(domain: string): string[] {
  const encoded = encodeURIComponent(domain);
  const endpoints = [`https://rdap.org/domain/${encoded}`];
  if (isCnDomain(domain)) {
    endpoints.push(
      `https://rdap.cnnic.cn/domain/${encoded}`,
      `https://rdap.cnnic.cn/rdap/domain/${encoded}`,
    );
  }
  return endpoints;
}

async function fetchRdap(url: string, timeoutMs: number): Promise<any | null> {
  let res: Response;
  try {
    res = await fetch(url, {
      headers: {
        Accept: 'application/rdap+json, application/json',
        'User-Agent': BROWSER_UA,
      },
      signal: AbortSignal.timeout(Math.max(600, timeoutMs)),
      redirect: 'follow',
    });
  } catch {
    return null;
  }

  if (!res.ok) return null;
  const data = await res.json();
  if (data?.errorCode === 404) return null;
  if (data?.objectClassName && data.objectClassName !== 'domain') return null;
  return data;
}

function registrarNameFromEntity(entity: any): string {
  return vcardField(entity, 'fn') || vcardField(entity, 'org') || '';
}

function findRegistrarEntity(rdap: any): any | undefined {
  return (rdap.entities || []).find(
    (entity: any) => Array.isArray(entity.roles) && entity.roles.includes('registrar'),
  );
}

async function maybeFollowRegistrar(rdap: any, timeoutMs: number): Promise<any | null> {
  if (timeoutMs < 800) return null;
  const existing = findRegistrarEntity(rdap);
  if (registrarNameFromEntity(existing)) return null;

  const candidates: string[] = [];
  for (const link of existing?.links || []) {
    if (typeof link?.href === 'string' && (link.rel === 'related' || link.rel === 'self')) {
      candidates.push(link.href);
    }
  }
  for (const link of rdap.links || []) {
    if (typeof link?.href === 'string' && link.rel === 'related') {
      candidates.push(link.href);
    }
  }

  for (const href of candidates) {
    try {
      const url = new URL(href);
      if (url.protocol !== 'https:') continue;
      if (isIP(url.hostname) && isBlockedIp(url.hostname)) continue;
      const related = await fetchRdap(url.href, timeoutMs);
      if (related && (findRegistrarEntity(related) || related.objectClassName === 'domain')) {
        return related;
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

function parseRdap(domain: string, punycode: string, rdap: any, endpoint: string): WhoisResult {
  const events: any[] = Array.isArray(rdap.events) ? rdap.events : [];
  const findEvent = (...actions: string[]) => {
    const event = events.find((item) => actions.includes(String(item.eventAction || '').toLowerCase()));
    return event?.eventDate ? String(event.eventDate) : undefined;
  };

  const registrarEntity = findRegistrarEntity(rdap);

  const nameservers = Array.isArray(rdap.nameservers)
    ? rdap.nameservers
        .map((ns: any) => String(ns.ldhName || ns.unicodeName || '').toLowerCase())
        .filter(Boolean)
    : [];

  return {
    domain: rdap.ldhName ? String(rdap.ldhName).toLowerCase() : domain,
    punycode,
    unicodeName: rdap.unicodeName ? String(rdap.unicodeName) : undefined,
    registrar: registrarNameFromEntity(registrarEntity),
    registrarEmail: vcardField(registrarEntity, 'email'),
    status: Array.isArray(rdap.status) ? rdap.status.map(String) : [],
    nameservers,
    dnsNameservers: [],
    created: findEvent('registration', 'registered'),
    updated: findEvent('last changed', 'last update of rdap database', 'last update'),
    expiry: findEvent('expiration', 'expired'),
    dnssec: typeof rdap.secureDNS?.delegationSigned === 'boolean' ? rdap.secureDNS.delegationSigned : undefined,
    rdapHost: safeHost(endpoint),
  };
}

function mergeRegistrar(target: WhoisResult, related: any) {
  const registrarEntity = findRegistrarEntity(related);
  if (!target.registrar) {
    target.registrar = registrarNameFromEntity(registrarEntity) || target.registrar;
  }
  if (!target.registrarEmail) {
    target.registrarEmail = vcardField(registrarEntity, 'email');
  }
  if (!target.created || !target.expiry) {
    const extra = parseRdap(target.domain, target.punycode, related, target.rdapHost || '');
    target.created = target.created || extra.created;
    target.updated = target.updated || extra.updated;
    target.expiry = target.expiry || extra.expiry;
    if (target.nameservers.length === 0) target.nameservers = extra.nameservers;
    if (target.status.length === 0) target.status = extra.status;
  }
}

function vcardField(entity: any, name: string): string | undefined {
  const vcard = entity?.vcardArray?.[1];
  if (!Array.isArray(vcard)) return undefined;
  const row = vcard.find((item: any) => Array.isArray(item) && item[0] === name);
  if (!row) return undefined;
  const value = row[3];
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function safeHost(url: string): string | undefined {
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

async function lookupNs(domain: string): Promise<string[]> {
  try {
    const ns = await Promise.race([
      resolveNs(domain),
      new Promise<string[]>((_, reject) => {
        setTimeout(() => reject(new Error('ns timeout')), 1500);
      }),
    ]);
    if (ns.length) return ns.map((item) => item.replace(/\.$/, '').toLowerCase()).sort();
  } catch {
    // fall through to DoH
  }
  const endpoints = [
    `https://dns.alidns.com/resolve?name=${encodeURIComponent(domain)}&type=NS`,
    `https://doh.pub/dns-query?name=${encodeURIComponent(domain)}&type=NS`,
    `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=NS`,
  ];
  for (const endpoint of endpoints) {
    const records = await lookupNsDoh(endpoint);
    if (records.length) return records;
  }
  return [];
}

async function lookupNsDoh(url: string): Promise<string[]> {
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/dns-json', 'User-Agent': BROWSER_UA },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { Answer?: { data?: string }[] };
    return (data.Answer || [])
      .map((item) => String(item.data || '').replace(/\.$/, '').toLowerCase())
      .filter(Boolean)
      .sort();
  } catch {
    return [];
  }
}


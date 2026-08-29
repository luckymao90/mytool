import { readFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';
import path from 'node:path';
import { IPv4, newWithBuffer, type Searcher } from 'ip2region.js';
import { detectIpVersion } from './net-utils';
import { isPrivateOrReservedIp } from './ssrf';
import { BROWSER_UA, errorMessage } from './fetch-public';

export interface IpLookupResult {
  ip: string;
  version: 'v4' | 'v6';
  isPrivate: boolean;
  country: string;
  province: string;
  city: string;
  isp: string;
  countryCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  asn?: string;
  source: 'ip2region' | 'ipwho' | 'ip-api' | 'local';
  resolvedFrom?: string;
  queriedAt: string;
}

let v4Searcher: Searcher | null = null;
let v4SearcherTried = false;

function getV4Searcher(): Searcher | null {
  if (v4SearcherTried) return v4Searcher;
  v4SearcherTried = true;
  try {
    const dbPath = path.join(process.cwd(), 'src/data/ip2region_v4.xdb');
    const buffer = readFileSync(dbPath);
    v4Searcher = newWithBuffer(IPv4, buffer);
  } catch (err) {
    console.error('[ip2region] failed to load xdb', errorMessage(err));
    v4Searcher = null;
  }
  return v4Searcher;
}

export async function lookupIp(query: string): Promise<IpLookupResult> {
  const trimmed = query.trim();
  const version = detectIpVersion(trimmed);
  if (version) {
    return lookupNumericIp(trimmed, version);
  }

  const hostname = trimmed.replace(/^https?:\/\//i, '').split('/')[0].replace(/^\[|\]$/g, '');
  if (!hostname) {
    throw new Error('请输入 IP 或域名');
  }

  const resolved = await lookup(hostname, { all: true });
  const ipv4 = resolved.find((item) => item.family === 4)?.address;
  const ipv6 = resolved.find((item) => item.family === 6)?.address;
  const ip = ipv4 || ipv6;
  if (!ip) {
    throw new Error(`无法解析域名 ${hostname}`);
  }
  const result = await lookupNumericIp(ip, ipv4 ? 'v4' : 'v6');
  result.resolvedFrom = hostname;
  return result;
}

async function lookupNumericIp(ip: string, version: 'v4' | 'v6'): Promise<IpLookupResult> {
  const queriedAt = new Date().toISOString();

  if (isPrivateOrReservedIp(ip)) {
    const offline = version === 'v4' ? await searchIp2region(ip) : null;
    return {
      ip,
      version,
      isPrivate: true,
      country: offline?.country && offline.country !== 'Reserved' ? offline.country : '私网/保留地址',
      province: offline?.province && offline.province !== 'Reserved' ? offline.province : '',
      city: offline?.city || '',
      isp: offline?.isp || '',
      source: 'local',
      queriedAt,
    };
  }

  if (version === 'v4') {
    const offline = await searchIp2region(ip);
    if (offline && (offline.country || offline.isp)) {
      const extra = await lookupOnlineExtra(ip);
      return {
        ip,
        version,
        isPrivate: false,
        country: offline.country,
        province: offline.province,
        city: offline.city,
        isp: offline.isp,
        countryCode: extra?.countryCode || offline.countryCode,
        timezone: extra?.timezone,
        lat: extra?.lat,
        lon: extra?.lon,
        asn: extra?.asn,
        source: 'ip2region',
        queriedAt,
      };
    }
  }

  const online = await lookupOnlineFull(ip);
  if (online) {
    return { ...online, ip, version, isPrivate: false, queriedAt };
  }

  throw new Error('暂时无法查询该 IP 的归属地');
}

async function searchIp2region(ip: string): Promise<{
  country: string;
  province: string;
  city: string;
  isp: string;
  countryCode?: string;
} | null> {
  const searcher = getV4Searcher();
  if (!searcher) return null;
  try {
    const region = await searcher.search(ip);
    if (!region) return null;
    return parseIp2region(region);
  } catch {
    return null;
  }
}

function parseIp2region(region: string) {
  const parts = region.split('|').map((part) => part.trim());
  const blank = (value?: string) => {
    if (!value || value === '0' || value === '内网IP' || value === '-') return '';
    return value;
  };

  // Current xdb: country|province|city|isp|countryCode
  if (parts.length >= 5 && /^[A-Z]{2}$/.test(parts[4] || '')) {
    return {
      country: blank(parts[0]),
      province: blank(parts[1]),
      city: blank(parts[2]),
      isp: blank(parts[3]),
      countryCode: parts[4],
    };
  }

  // Legacy xdb: country|region|province|city|isp
  return {
    country: blank(parts[0]),
    province: blank(parts[2] || parts[1]),
    city: blank(parts[3]),
    isp: blank(parts[4]),
  };
}

interface OnlineGeo {
  country: string;
  province: string;
  city: string;
  isp: string;
  countryCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  asn?: string;
  source: 'ipwho' | 'ip-api';
}

async function lookupOnlineFull(ip: string): Promise<OnlineGeo | null> {
  return (await lookupIpwho(ip)) || (await lookupIpApi(ip));
}

async function lookupOnlineExtra(ip: string): Promise<Partial<OnlineGeo> | null> {
  try {
    return await lookupIpwho(ip);
  } catch {
    return null;
  }
}

async function lookupIpwho(ip: string): Promise<OnlineGeo | null> {
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      headers: { 'User-Agent': BROWSER_UA, Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, any>;
    if (data.success === false) return null;
    return {
      country: data.country || '',
      province: data.region || '',
      city: data.city || '',
      isp: data.connection?.isp || data.connection?.org || '',
      countryCode: data.country_code || '',
      timezone: data.timezone?.id || data.timezone || '',
      lat: typeof data.latitude === 'number' ? data.latitude : undefined,
      lon: typeof data.longitude === 'number' ? data.longitude : undefined,
      asn: data.connection?.asn ? `AS${data.connection.asn}` : undefined,
      source: 'ipwho',
    };
  } catch {
    return null;
  }
}

async function lookupIpApi(ip: string): Promise<OnlineGeo | null> {
  try {
    const res = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?lang=zh-CN`, {
      headers: { 'User-Agent': BROWSER_UA, Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, any>;
    if (data.status !== 'success') return null;
    return {
      country: data.country || '',
      province: data.regionName || '',
      city: data.city || '',
      isp: data.isp || data.org || '',
      countryCode: data.countryCode || '',
      timezone: data.timezone || '',
      lat: typeof data.lat === 'number' ? data.lat : undefined,
      lon: typeof data.lon === 'number' ? data.lon : undefined,
      asn: data.as || undefined,
      source: 'ip-api',
    };
  } catch {
    return null;
  }
}

export async function detectPublicClientIp(fallbackIp: string): Promise<string> {
  if (fallbackIp && isIP(fallbackIp) && !isPrivateOrReservedIp(fallbackIp)) {
    return fallbackIp;
  }
  try {
    const res = await fetch('https://ipwho.is/', {
      headers: { 'User-Agent': BROWSER_UA, Accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    });
    const data = (await res.json()) as { ip?: string; success?: boolean };
    if (data.success !== false && data.ip && isIP(data.ip)) {
      return data.ip;
    }
  } catch {
    // ignore
  }
  if (fallbackIp && isIP(fallbackIp)) return fallbackIp;
  throw new Error('无法识别本机公网 IP');
}

import { isIP } from 'node:net';
import { SsrfError } from './ssrf';

export function normalizeDomain(input: string): string {
  let value = input.trim();
  if (!value) {
    throw new InputError('请输入域名');
  }

  if (value.includes('://')) {
    try {
      value = new URL(value).hostname;
    } catch {
      throw new InputError('域名格式无效');
    }
  } else {
    value = value.split('/')[0].split('?')[0].split('#')[0];
  }

  value = value.replace(/\.$/, '').replace(/^\[|\]$/g, '');
  if (value.toLowerCase().startsWith('www.')) {
    value = value.slice(4);
  }

  let hostname: string;
  try {
    hostname = new URL(`http://${value}`).hostname;
  } catch {
    throw new InputError('域名格式无效');
  }

  if (!hostname || hostname.includes(':') || isIP(hostname)) {
    throw new InputError('请输入有效域名，而不是 IP 地址');
  }
  if (!hostname.includes('.') || hostname.startsWith('.') || hostname.endsWith('.')) {
    throw new InputError('域名格式无效');
  }
  return hostname;
}

export function normalizeHttpUrl(input: string): URL {
  let value = input.trim();
  if (!value) {
    throw new InputError('请输入网址');
  }
  if (!/^https?:\/\//i.test(value)) {
    value = `https://${value}`;
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new InputError('网址格式无效');
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new InputError('仅支持 http / https 网址');
  }
  if (!url.hostname) {
    throw new InputError('网址缺少主机名');
  }
  if (url.username || url.password) {
    throw new SsrfError('不允许带用户名或密码的网址');
  }
  return url;
}

export function detectIpVersion(ip: string): 'v4' | 'v6' | null {
  const version = isIP(ip);
  if (version === 4) return 'v4';
  if (version === 6) return 'v6';
  return null;
}

export class InputError extends Error {
  readonly code = 'INVALID_INPUT' as const;
  constructor(message: string) {
    super(message);
    this.name = 'InputError';
  }
}

export function isCnDomain(domain: string): boolean {
  const lower = domain.toLowerCase();
  return (
    lower.endsWith('.cn') ||
    lower.endsWith('.xn--fiqs8s') ||
    lower.endsWith('.中国') ||
    lower.endsWith('.中國')
  );
}

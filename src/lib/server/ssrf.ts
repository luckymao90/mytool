import ipaddr from 'ipaddr.js';
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';

const BLOCKED_RANGES = new Set([
  'unspecified',
  'broadcast',
  'multicast',
  'linkLocal',
  'loopback',
  'private',
  'reserved',
  'carrierGradeNat',
  'uniqueLocal',
  'benchmarking',
]);

export function isBlockedIp(ip: string): boolean {
  try {
    const addr = ipaddr.process(ip);
    return BLOCKED_RANGES.has(addr.range());
  } catch {
    return true;
  }
}

export function isPrivateOrReservedIp(ip: string): boolean {
  return isBlockedIp(ip);
}

export async function resolvePublicHost(hostname: string): Promise<string[]> {
  if (isIP(hostname)) {
    if (isBlockedIp(hostname)) {
      throw new SsrfError('不允许访问内网或保留地址');
    }
    return [hostname];
  }

  let records: { address: string }[];
  try {
    records = await lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new SsrfError(`无法解析主机名 ${hostname}`);
  }

  const addresses = records.map((r) => r.address);
  if (addresses.length === 0) {
    throw new SsrfError(`无法解析主机名 ${hostname}`);
  }
  if (addresses.some(isBlockedIp)) {
    throw new SsrfError('目标解析到内网或保留地址，已拦截');
  }
  return addresses;
}

export class SsrfError extends Error {
  readonly code = 'SSRF_BLOCKED' as const;
  constructor(message: string) {
    super(message);
    this.name = 'SsrfError';
  }
}

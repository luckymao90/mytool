import { NextRequest, NextResponse } from 'next/server';
import { consumeRateLimit } from './rate-limit';
import { InputError } from './net-utils';
import { SsrfError } from './ssrf';
import { FetchPublicError, errorMessage } from './fetch-public';

export type ApiErrorCode =
  | 'INVALID_INPUT'
  | 'SSRF_BLOCKED'
  | 'PRIVATE_IP'
  | 'UPSTREAM_TIMEOUT'
  | 'UPSTREAM_ERROR'
  | 'NOT_FOUND'
  | 'RATE_LIMITED'
  | 'UNSUPPORTED'
  | 'RESPONSE_TOO_LARGE';

export function jsonOk<T extends object>(
  data: T,
  init?: { status?: number; headers?: HeadersInit },
) {
  return NextResponse.json({ ok: true, ...data }, { status: init?.status ?? 200, headers: init?.headers });
}

export function jsonFail(error: ApiErrorCode, message: string, status = 400, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, error, message }, { status, headers });
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return stripIpv4Mapped(forwarded.split(',')[0].trim());
  }
  const realIp =
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-vercel-forwarded-for');
  if (realIp) return stripIpv4Mapped(realIp.split(',')[0].trim());
  return '';
}

export function enforceRateLimit(request: NextRequest) {
  const ip = getClientIp(request) || 'anonymous';
  const result = consumeRateLimit(ip);
  if (!result.ok) {
    return jsonFail('RATE_LIMITED', '请求过于频繁，请稍后再试', 429, {
      'Retry-After': String(result.retryAfterSec),
    });
  }
  return null;
}

export function jsonFromUnknownError(err: unknown) {
  if (err instanceof InputError) {
    return jsonFail('INVALID_INPUT', err.message, 400);
  }
  if (err instanceof SsrfError) {
    return jsonFail('SSRF_BLOCKED', err.message, 400);
  }
  if (err instanceof FetchPublicError) {
    const status = err.code === 'UPSTREAM_TIMEOUT' ? 504 : err.code === 'RESPONSE_TOO_LARGE' ? 413 : 502;
    return jsonFail(err.code, err.message, status);
  }
  if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
    return jsonFail('UPSTREAM_TIMEOUT', '上游查询超时', 504);
  }
  return jsonFail('UPSTREAM_ERROR', errorMessage(err) || '查询失败', 502);
}

function stripIpv4Mapped(ip: string): string {
  if (ip.startsWith('::ffff:')) return ip.slice(7);
  return ip;
}

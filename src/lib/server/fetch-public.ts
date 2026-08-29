import { normalizeHttpUrl } from './net-utils';
import { resolvePublicHost, SsrfError } from './ssrf';

export const FETCH_TIMEOUT_MS = 8000;
export const FETCH_MAX_BYTES = 2 * 1024 * 1024;
export const FETCH_MAX_REDIRECTS = 5;

export const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

export class FetchPublicError extends Error {
  readonly code: 'UPSTREAM_TIMEOUT' | 'UPSTREAM_ERROR' | 'RESPONSE_TOO_LARGE' | 'SSRF_BLOCKED';
  constructor(code: FetchPublicError['code'], message: string) {
    super(message);
    this.name = 'FetchPublicError';
    this.code = code;
  }
}

export interface PublicFetchResult {
  finalUrl: string;
  status: number;
  headers: Headers;
  buffer: Buffer;
  contentType: string;
}

export async function fetchPublicUrl(
  input: string,
  init?: { headers?: Record<string, string>; timeoutMs?: number },
): Promise<PublicFetchResult> {
  let current = normalizeHttpUrl(input);
  const timeoutMs = init?.timeoutMs ?? FETCH_TIMEOUT_MS;
  const deadline = Date.now() + timeoutMs;

  for (let hop = 0; hop <= FETCH_MAX_REDIRECTS; hop++) {
    await resolvePublicHost(current.hostname);

    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      throw new FetchPublicError('UPSTREAM_TIMEOUT', '请求超时');
    }

    let response: Response;
    try {
      response = await fetch(current.href, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(remaining),
        headers: {
          'User-Agent': BROWSER_UA,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
          ...init?.headers,
        },
      });
    } catch (err) {
      if (err instanceof FetchPublicError || err instanceof SsrfError) throw err;
      if (isTimeoutError(err)) {
        throw new FetchPublicError('UPSTREAM_TIMEOUT', '请求超时');
      }
      throw new FetchPublicError('UPSTREAM_ERROR', `无法访问目标网站：${errorMessage(err)}`);
    }

    if (isRedirect(response.status)) {
      const location = response.headers.get('location');
      if (!location) {
        throw new FetchPublicError('UPSTREAM_ERROR', '重定向缺少 Location');
      }
      current = new URL(location, current);
      if (current.protocol !== 'http:' && current.protocol !== 'https:') {
        throw new SsrfError('重定向到了非 http(s) 地址');
      }
      continue;
    }

    const buffer = await readLimitedBody(response);
    return {
      finalUrl: current.href,
      status: response.status,
      headers: response.headers,
      buffer,
      contentType: response.headers.get('content-type') || '',
    };
  }

  throw new FetchPublicError('UPSTREAM_ERROR', '重定向次数过多');
}

async function readLimitedBody(response: Response): Promise<Buffer> {
  const lengthHeader = response.headers.get('content-length');
  if (lengthHeader && Number(lengthHeader) > FETCH_MAX_BYTES) {
    throw new FetchPublicError('RESPONSE_TOO_LARGE', '响应超过 2MB 限制');
  }

  if (!response.body) {
    return Buffer.from(await response.arrayBuffer());
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > FETCH_MAX_BYTES) {
      await reader.cancel();
      throw new FetchPublicError('RESPONSE_TOO_LARGE', '响应超过 2MB 限制');
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}

function isRedirect(status: number): boolean {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

function isTimeoutError(err: unknown): boolean {
  return (
    (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) ||
    (typeof err === 'object' && err !== null && 'code' in err && (err as { code?: string }).code === 'ABORT_ERR')
  );
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

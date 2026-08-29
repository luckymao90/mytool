import { NextRequest } from 'next/server';
import { detectPublicClientIp, lookupIp } from '@/lib/server/ip-lookup';
import { enforceRateLimit, getClientIp, jsonFail, jsonFromUnknownError, jsonOk } from '@/lib/server/api-response';
import { InputError } from '@/lib/server/net-utils';

export const runtime = 'nodejs';
export const maxDuration = 10;
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(request);
  if (limited) return limited;

  try {
    const raw = request.nextUrl.searchParams.get('ip')?.trim() || '';
    const target = raw || (await detectPublicClientIp(getClientIp(request)));
    const result = await lookupIp(target);
    return jsonOk({ ...result, queried: raw ? 'target' : 'self' });
  } catch (err) {
    if (err instanceof InputError) return jsonFail('INVALID_INPUT', err.message, 400);
    return jsonFromUnknownError(err);
  }
}

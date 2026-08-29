import { NextRequest } from 'next/server';
import { lookupWhois } from '@/lib/server/whois-rdap';
import { enforceRateLimit, jsonFromUnknownError, jsonOk } from '@/lib/server/api-response';

export const runtime = 'nodejs';
export const maxDuration = 10;
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(request);
  if (limited) return limited;

  const domain = request.nextUrl.searchParams.get('domain') || '';
  try {
    const result = await lookupWhois(domain);
    return jsonOk(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (err) {
    return jsonFromUnknownError(err);
  }
}

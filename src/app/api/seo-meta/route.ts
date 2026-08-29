import { NextRequest } from 'next/server';
import { extractSeoMeta } from '@/lib/server/html-meta';
import { enforceRateLimit, jsonFromUnknownError, jsonOk } from '@/lib/server/api-response';

export const runtime = 'nodejs';
export const maxDuration = 10;
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(request);
  if (limited) return limited;

  const url = request.nextUrl.searchParams.get('url') || '';
  try {
    const result = await extractSeoMeta(url);
    return jsonOk(result);
  } catch (err) {
    return jsonFromUnknownError(err);
  }
}

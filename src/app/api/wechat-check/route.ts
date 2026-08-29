import { NextRequest } from 'next/server';
import { checkWechatUrl } from '@/lib/server/wechat-check';
import { enforceRateLimit, jsonFromUnknownError, jsonOk } from '@/lib/server/api-response';

export const runtime = 'nodejs';
export const maxDuration = 10;
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(request);
  if (limited) return limited;

  const url = request.nextUrl.searchParams.get('url') || '';
  try {
    const result = await checkWechatUrl(url);
    return jsonOk(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    return jsonFromUnknownError(err);
  }
}

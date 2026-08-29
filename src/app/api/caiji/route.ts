import { NextRequest } from 'next/server';
import { extractArticle } from '@/lib/server/article-extract';
import { enforceRateLimit, jsonFail, jsonFromUnknownError, jsonOk } from '@/lib/server/api-response';

export const runtime = 'nodejs';
export const maxDuration = 10;
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(request);
  if (limited) return limited;

  const url = request.nextUrl.searchParams.get('url') || '';
  try {
    const result = await extractArticle(url);
    return jsonOk(result);
  } catch (err) {
    if (typeof err === 'object' && err && 'code' in err && (err as { code?: string }).code === 'NOT_FOUND') {
      return jsonFail('NOT_FOUND', err instanceof Error ? err.message : '无法抽取正文', 422);
    }
    return jsonFromUnknownError(err);
  }
}

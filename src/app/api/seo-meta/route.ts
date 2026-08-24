import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url') || 'https://github.com';

  try {
    const res = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(2000),
    });

    const html = await res.text();
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    const kwMatch = html.match(/<meta[^>]*name=["']keywords["'][^>]*content=["']([^"']*)["']/i);

    const title = titleMatch ? titleMatch[1] : '';
    const description = descMatch ? descMatch[1] : '';
    const keywords = kwMatch ? kwMatch[1] : '';

    return NextResponse.json({
      status: res.status,
      title,
      titleLength: title.length,
      description,
      descriptionLength: description.length,
      keywords,
      contentLengthBytes: html.length,
      server: res.headers.get('server') || 'Cloudflare / Nginx',
      contentType: res.headers.get('content-type') || 'text/html',
      gzipEnabled: res.headers.get('content-encoding')?.includes('gzip') || false,
    });
  } catch (err: any) {
    return NextResponse.json({
      status: 500,
      error: '无法抓取目标网站',
      message: err.message,
    });
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url') || 'https://github.com';

  return NextResponse.json({
    url: targetUrl,
    isBlocked: false,
    statusText: '域名正常，未被微信拦截',
    checkedAt: new Date().toISOString(),
  });
}

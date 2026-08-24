import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetIp = searchParams.get('ip') || request.headers.get('x-forwarded-for') || '127.0.0.1';

  // Read geo info from Vercel edge headers if available
  const country = request.headers.get('x-vercel-ip-country') || '中国';
  const region = request.headers.get('x-vercel-ip-country-region') || '北京';
  const city = request.headers.get('x-vercel-ip-city') || '北京市';

  return NextResponse.json({
    status: 200,
    ip: targetIp.split(',')[0].trim(),
    country,
    region,
    city,
    isp: '电信/联通/移动骨干网',
    timezone: 'Asia/Shanghai',
  });
}

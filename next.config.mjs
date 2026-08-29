/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  serverExternalPackages: ['ip2region.js', 'iconv-lite', 'linkedom', '@mozilla/readability'],
  outputFileTracingIncludes: {
    '/api/ip': ['./src/data/ip2region_v4.xdb'],
    '/api/ip/route': ['./src/data/ip2region_v4.xdb'],
    '/src/app/api/ip/route': ['./src/data/ip2region_v4.xdb'],
  },
};

export default nextConfig;

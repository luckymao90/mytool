import { MetadataRoute } from 'next';
import { TOOLS_CONFIG } from '@/config/tools.config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://devtools.vercel.app';

  const toolUrls: MetadataRoute.Sitemap = TOOLS_CONFIG.map((tool) => ({
    url: `${baseUrl}${tool.path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: tool.featured ? 0.9 : 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...toolUrls,
  ];
}

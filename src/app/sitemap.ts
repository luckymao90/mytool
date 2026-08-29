import { MetadataRoute } from 'next';
import { VISIBLE_TOOLS } from '@/config/tools.config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://devtools.vercel.app';

  const toolUrls: MetadataRoute.Sitemap = VISIBLE_TOOLS.map((tool) => ({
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

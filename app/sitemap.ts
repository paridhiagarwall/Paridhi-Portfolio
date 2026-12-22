import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { capabilities } from '@/content/skills';

const SITE_URL = 'https://paridhi-agarwal.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: 'monthly', priority: 0.8 },
    ...capabilities.map((c) => ({
      url: `${SITE_URL}/skills/${c.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}

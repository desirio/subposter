import type { MetadataRoute } from 'next'
import { comparisons } from '@/lib/comparisons'
import { posts } from '@/lib/blog'

const BASE_URL = 'https://www.desirio.co.uk'

export default function sitemap(): MetadataRoute.Sitemap {
  const comparisonPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/vs`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...comparisons.map((c) => ({
      url: `${BASE_URL}/vs/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  const blogPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: 'monthly' as const,
      priority: p.pillar ? 0.9 : 0.7,
    })),
  ]

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    ...comparisonPages,
    ...blogPages,
  ]
}

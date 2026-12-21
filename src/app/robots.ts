import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/settings', '/onboarding', '/posts'],
      },
    ],
    sitemap: 'https://www.desirio.co.uk/sitemap.xml',
  }
}

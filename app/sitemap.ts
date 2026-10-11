import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://lifeeletric.com'
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/privacidade`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}

import type { MetadataRoute } from 'next'

// Le pagine personali restano fuori da Google con "noindex" nei loro layout: qui blocchiamo solo le API
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://guessthelength.vercel.app/sitemap.xml',
  }
}

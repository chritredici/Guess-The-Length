import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/play', '/leaderboard', '/login', '/register', '/privacy', '/terms'].map((pagina) => ({
    url: `https://guessthelength.vercel.app${pagina}`,
  }))
}

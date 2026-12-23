/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
    unoptimized: true, // Disabilita l'ottimizzazione per permettere SVG e immagini dinamiche
  },
  // Headers di sicurezza e cache
  // Nota: Gli header di sicurezza principali sono gestiti dal proxy.ts
  // Qui configuriamo solo CSP e cache per risorse statiche
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // 'unsafe-eval' serve solo a Next.js in sviluppo, 'unsafe-inline' agli script inline di Next.js
              `script-src 'self' ${process.env.NODE_ENV === 'development' ? "'unsafe-eval' " : ''}'unsafe-inline'`,
              "style-src 'self' 'unsafe-inline'", // 'unsafe-inline' necessario per Tailwind CSS
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://*.supabase.co https://*.supabase.in wss://*.supabase.co",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "media-src 'self'",
              "worker-src 'self' blob:",
            ].join('; ')
          },
          // Altri header di sicurezza sono gestiti dal proxy.ts
          // per evitare duplicazioni e per poter applicare logica condizionale
        ]
      }
    ]
  },
  // Evita che `next dev` scriva da solo un file AGENTS.md nel progetto
  agentRules: false,
  experimental: { agentUpgrade: false },
}

module.exports = nextConfig


import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nuova password | Guess the Length',
  description: 'Scegli una nuova password.',
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

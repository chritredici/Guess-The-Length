import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Accedi | Guess the Length',
  description: 'Entra nel tuo account Guess the Length.',
  alternates: { canonical: '/login' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

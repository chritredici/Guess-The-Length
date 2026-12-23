import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Profilo | Guess the Length',
  description: 'Il tuo account Guess the Length.',
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

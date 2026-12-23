import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resoconto | Guess the Length',
  description: 'Il resoconto delle tue partite.',
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

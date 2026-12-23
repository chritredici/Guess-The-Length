import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recupera la password | Guess the Length',
  description: 'Richiedi il link per scegliere una nuova password.',
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

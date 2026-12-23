import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Registrati | Guess the Length',
  description: 'Crea un account per salvare i punteggi e comparire in classifica.',
  alternates: { canonical: '/register' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

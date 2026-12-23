import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Verifica email | Guess the Length',
  description: 'Conferma del tuo indirizzo email.',
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

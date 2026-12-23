import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gioca | Guess the Length',
  description: 'Allunga il metro a occhio e avvicinati alla misura richiesta in tre round.',
  alternates: { canonical: '/play' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

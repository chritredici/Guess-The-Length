import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Classifica | Guess the Length',
  description: 'I giocatori più precisi di Guess the Length, della settimana e di sempre.',
  alternates: { canonical: '/leaderboard' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = { title: 'Pagina non trovata | Guess the Length' }

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="entra mx-auto max-w-md px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre text-5xl">Pagina non trovata</h1>
        <p className="mt-4 text-grafite">Questo indirizzo non esiste o è stato spostato.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-nastro">
            Vai alla home
          </Link>
          <Link href="/play" className="btn btn-linea">
            Gioca
          </Link>
        </div>
      </main>
    </>
  )
}

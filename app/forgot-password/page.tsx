'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { supabase } from '@/lib/supabase'
import { validateEmail, sanitizeEmail } from '@/lib/validation'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [inviata, setInviata] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const validation = validateEmail(email)
    if (!validation.valid) {
      setError(validation.error || 'Email non valida')
      return
    }

    setLoading(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(sanitizeEmail(email), {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setLoading(false)

    if (resetError) {
      setError('Richiesta non riuscita. Attendi un minuto e riprova.')
    } else {
      setInviata(true)
    }
  }

  return (
    <>
      <Navbar />
      <main className="entra mx-auto max-w-md px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre text-5xl">Recupera la password</h1>

        {inviata ? (
          // Stesso messaggio per ogni indirizzo: non riveliamo chi ha un account
          <p className="avviso-ok mt-6" role="status">
            Se esiste un account con questo indirizzo, riceverai un&apos;email con il link per scegliere una nuova
            password. Guarda anche nello spam.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <p className="text-grafite">Scrivi la tua email: ti mandiamo un link per scegliere una nuova password.</p>
            <div>
              <label htmlFor="email" className="etichetta">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="campo"
                placeholder="tua@email.com"
              />
            </div>
            {error && (
              <div className="avviso-errore" role="alert">
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn btn-nastro w-full">
              {loading ? 'Invio in corso...' : 'Invia il link'}
            </button>
          </form>
        )}

        <Link href="/login" className="btn btn-linea btn-piccolo mt-6">
          Torna al login
        </Link>
      </main>
    </>
  )
}

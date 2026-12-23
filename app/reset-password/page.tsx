'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { useAuth } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabase'
import { validatePassword } from '@/lib/validation'

export default function ResetPasswordPage() {
  // Il link ricevuto via email apre una sessione: senza sessione non si può cambiare nulla
  const { user, loading } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [fatto, setFatto] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const validation = validatePassword(password, true)
    if (!validation.valid) {
      setError(validation.error || 'Password non valida')
      return
    }

    setSaving(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    if (updateError) {
      setSaving(false)
      setError(
        updateError.code === 'same_password'
          ? 'La nuova password deve essere diversa da quella attuale.'
          : updateError.code === 'weak_password'
            ? 'Password troppo debole. Scegline una più lunga o meno comune.'
            : 'Password non aggiornata. Richiedi un nuovo link e riprova.'
      )
      return
    }

    // Chi era entrato con la vecchia password deve uscire
    await supabase.auth.signOut({ scope: 'others' })
    setSaving(false)
    setFatto(true)
  }

  return (
    <>
      <Navbar />
      <main className="entra mx-auto max-w-md px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre text-5xl">Nuova password</h1>

        {loading ? (
          <div className="caricamento mt-6" role="status" aria-label="Caricamento" />
        ) : fatto ? (
          <>
            <p className="avviso-ok mt-6" role="status">
              Password aggiornata.
            </p>
            <Link href="/" className="btn btn-nastro mt-6">
              Vai alla home
            </Link>
          </>
        ) : !user ? (
          <>
            <p className="mt-4 text-grafite">Il link non è valido o è scaduto. Richiedine uno nuovo.</p>
            <Link href="/forgot-password" className="btn btn-nastro mt-6">
              Richiedi un nuovo link
            </Link>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="password" className="etichetta">
                Nuova password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="campo"
                placeholder="••••••••"
              />
              <p className="mt-1 text-xs text-grafite">
                Minimo 8 caratteri, con una maiuscola, una minuscola e un numero
              </p>
            </div>
            {error && (
              <div className="avviso-errore" role="alert">
                {error}
              </div>
            )}
            <button type="submit" disabled={saving} className="btn btn-nastro w-full">
              {saving ? 'Salvataggio...' : 'Salva la password'}
            </button>
          </form>
        )}
      </main>
    </>
  )
}

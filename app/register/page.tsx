'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { AccediConGoogle } from '@/components/AccediConGoogle'
import { supabase } from '@/lib/supabase'
import { checkUsernameExists } from '@/lib/profile'
import { validateUsername, validateEmail, validatePassword, sanitizeUsername, sanitizeEmail } from '@/lib/validation'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [inviata, setInviata] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [lastAttempt, setLastAttempt] = useState(0)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Rate limiting lato client (base)
    const now = Date.now()
    const timeSinceLastAttempt = now - lastAttempt
    
    // Reset tentativi dopo 1 minuto
    if (timeSinceLastAttempt > 60000) {
      setAttempts(0)
    }
    
    // Blocca se troppi tentativi
    if (attempts >= 5 && timeSinceLastAttempt < 60000) {
      const remainingSeconds = Math.ceil((60000 - timeSinceLastAttempt) / 1000)
      setError(`Troppi tentativi falliti. Riprova tra ${remainingSeconds} secondi.`)
      setLoading(false)
      return
    }
    
    setLoading(true)

    // Validazione username
    const usernameValidation = validateUsername(username)
    if (!usernameValidation.valid) {
      setError(usernameValidation.error || 'Username non valido')
      setLoading(false)
      return
    }

    // Validazione email
    const emailValidation = validateEmail(email)
    if (!emailValidation.valid) {
      setError(emailValidation.error || 'Email non valida')
      setLoading(false)
      return
    }

    // Validazione password
    const passwordValidation = validatePassword(password, true)
    if (!passwordValidation.valid) {
      setError(passwordValidation.error || 'Password non valida')
      setLoading(false)
      return
    }

    // Sanitizza input
    const trimmedUsername = sanitizeUsername(username)
    const trimmedEmail = sanitizeEmail(email)

    // Verifica che l'username sia unico (controllo client-side)
    try {
      const usernameExists = await checkUsernameExists(trimmedUsername)
      if (usernameExists) {
        setError('Questo nome utente è già in uso. Per favore scegline un altro.')
        setLoading(false)
        return
      }
    } catch (error) {
      console.error('Error checking username:', error)
      // Continua con la registrazione, il server controllerà comunque
    }

    // Il trigger del database crea il profilo con l'username scelto
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: {
        data: { username: trimmedUsername },
        emailRedirectTo: `${window.location.origin}/auth/verify`,
      },
    })

    setLastAttempt(Date.now())
    setLoading(false)

    if (signUpError) {
      setAttempts(prev => prev + 1)
      console.error('Registration error:', signUpError.code)
      if (signUpError.message.toLowerCase().includes('username already exists')) {
        setError('Questo nome utente è già in uso. Per favore scegline un altro.')
      } else if (signUpError.code === 'weak_password') {
        setError('Password troppo debole. Scegline una più lunga o meno comune.')
      } else if (signUpError.status === 429) {
        setError('Troppe richieste. Attendi un momento e riprova.')
      } else {
        // Non diciamo se l'email è già registrata
        setError('Registrazione non riuscita. Se hai già un account accedi, altrimenti riprova più tardi.')
      }
      return
    }

    // Con la conferma via email non c'è ancora una sessione. Supabase risponde allo stesso modo
    // anche se l'email è già registrata, quindi il messaggio vale per entrambi i casi.
    if (data.session) {
      router.push('/')
    } else {
      setInviata(true)
    }
  }

  if (inviata) {
    return (
      <>
        <Navbar />
        <main className="entra mx-auto max-w-md px-5 pb-16 pt-10 md:pt-16">
          <h1 className="cifre text-5xl">Controlla l&apos;email</h1>
          <p className="mt-4 text-grafite" role="status">
            Se l&apos;indirizzo non è ancora registrato, riceverai un link per confermarlo e completare la
            registrazione. Guarda anche nello spam.
          </p>
          <p className="mt-3 text-grafite">
            Se hai già un account non arriva nulla: accedi, oppure recupera la password.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" className="btn btn-nastro">
              Accedi
            </Link>
            <Link href="/forgot-password" className="btn btn-linea">
              Recupera la password
            </Link>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="entra mx-auto max-w-md px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre text-6xl">Registrati</h1>
        <p className="mt-3 text-grafite">Crea il tuo account per salvare i punteggi.</p>

        <AccediConGoogle />

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div>
            <label htmlFor="username" className="etichetta">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
              maxLength={30}
              autoComplete="username"
              className="campo"
              placeholder="Il tuo username"
            />
            <p className="mt-1 text-xs text-grafite">Da 3 a 30 caratteri. È pubblico: compare in classifica.</p>
          </div>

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

          <div>
            <label htmlFor="password" className="etichetta">
              Password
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
            <p className="mt-1 text-xs text-grafite">Minimo 8 caratteri, con una maiuscola, una minuscola e un numero</p>
          </div>

          {error && (
            <div className="avviso-errore" role="alert">
              <p>{error}</p>
              {error.includes('già un account') && (
                <Link href="/login" className="mt-2 inline-block font-semibold underline">
                  Vai alla pagina di accesso
                </Link>
              )}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-nastro w-full">
            {loading ? 'Registrazione in corso...' : 'Registrati'}
          </button>
          <p className="text-xs text-grafite">
            Registrandoti, anche con Google, confermi di avere almeno 14 anni e accetti i{' '}
            <Link href="/terms" className="font-semibold underline">termini</Link>. Come usiamo i dati è spiegato
            nell&apos;informativa{' '}
            <Link href="/privacy" className="font-semibold underline">privacy</Link>.
          </p>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-grafite">
          <p>Hai già un account?</p>
          <Link href="/login" className="btn btn-linea btn-piccolo">
            Accedi
          </Link>
        </div>
      </main>
    </>
  )
}

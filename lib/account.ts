import type { User } from '@supabase/supabase-js'
import { supabase } from './supabase'

// Legge tutte le partite: Supabase ne restituisce al massimo 1000 per richiesta
async function tutteLePartite(userId: string) {
  const partite: unknown[] = []
  for (;;) {
    const { data, error } = await supabase
      .from('game_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at')
      .order('id')
      .range(partite.length, partite.length + 999)
    if (error) throw error
    if (!data.length) return partite
    partite.push(...data)
  }
}

// Scarica un file JSON con tutti i dati dell'account
export async function esportaDati(user: User): Promise<void> {
  const [profilo, punteggio, partite] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('scores').select('*').eq('user_id', user.id).maybeSingle(),
    tutteLePartite(user.id),
  ])
  if (profilo.error || punteggio.error) throw profilo.error || punteggio.error

  const dati = { account: user, profilo: profilo.data, miglior_punteggio: punteggio.data, partite }
  const url = URL.createObjectURL(new Blob([JSON.stringify(dati, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'guess-the-length-dati.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Cancella account, profilo, punteggi e partite. Lancia un errore se il server non conferma
export async function eliminaAccount(): Promise<void> {
  const { data } = await supabase.auth.getSession()
  const risposta = await fetch('/api/account', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${data.session?.access_token ?? ''}` },
  })
  if (!risposta.ok) throw new Error(`Cancellazione non riuscita (${risposta.status})`)
  await supabase.auth.signOut({ scope: 'local' })
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Termini | Guess the Length',
  description: 'Le regole per usare Guess the Length.',
  alternates: { canonical: '/terms' },
}

const sezioni = [
  {
    titolo: 'Il servizio',
    testo:
      'Guess the Length è un gioco gratuito gestito da Guido Christian Petrone. I contatti sono nella pagina privacy. Puoi giocare da ospite o creare un account per salvare i punteggi e comparire in classifica. Non ci sono acquisti, abbonamenti o premi.',
  },
  {
    titolo: 'Il tuo account',
    testo:
      'Per creare un account devi avere almeno 14 anni; da ospite può giocare chiunque. Usa un indirizzo email tuo e tieni la password al sicuro. Il nome utente è pubblico: non usare nomi offensivi, dati personali o il nome di un’altra persona.',
  },
  {
    titolo: 'Gioco corretto',
    testo:
      'Non alterare i punteggi, non usare programmi che giocano al posto tuo e non sovraccaricare il sito. Possiamo togliere dalla classifica i punteggi falsi e chiudere gli account che violano queste regole.',
  },
  {
    titolo: 'Disponibilità',
    testo:
      'Il gioco può cambiare, interrompersi o chiudere. Facciamo il possibile per farlo funzionare, ma non garantiamo che sia sempre disponibile o senza errori. Le misure a schermo dipendono dal dispositivo: non usarle per misurare oggetti reali.',
  },
  {
    titolo: 'Come smettere',
    testo:
      'Puoi eliminare l’account quando vuoi dalla pagina del profilo. Restano validi i diritti che la legge ti riconosce.',
  },
]

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre entra text-[clamp(3.4rem,14vw,7rem)]">Termini</h1>
        <p className="entra mt-3 max-w-[60ch] text-lg text-grafite">Le regole per giocare e per avere un account.</p>

        <div className="mt-10 grid gap-8 border-t border-riga pt-8">
          {sezioni.map((s) => (
            <section key={s.titolo}>
              <h2 className="text-2xl font-extrabold">{s.titolo}</h2>
              <p className="mt-2 max-w-[65ch] leading-relaxed text-grafite">{s.testo}</p>
            </section>
          ))}
        </div>

        <Link href="/privacy" className="btn btn-linea btn-piccolo mt-10">
          Leggi la privacy
        </Link>

        <p className="mt-8 text-sm text-sbiadito">Ultimo aggiornamento: 23 dicembre 2026</p>
      </main>
    </>
  )
}

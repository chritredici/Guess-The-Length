import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy | Guess the Length',
  description: 'Quali dati raccoglie Guess the Length e come li usa.',
}

const EMAIL = 'christianpetrone03@gmail.com'

const sezioni = [
  {
    titolo: 'Chi tratta i dati',
    testo: [
      `Il titolare del trattamento è Guido Christian Petrone. Per qualsiasi domanda o richiesta sui tuoi dati puoi scrivere a ${EMAIL}.`,
    ],
  },
  {
    titolo: 'Da ospite',
    testo: [
      "Se giochi senza account la partita resta nel tuo browser e il punteggio non viene salvato. Contiamo le visite in forma aggregata, come spiegato in “Statistiche delle visite”. Come per ogni sito, il servizio che lo ospita riceve l'indirizzo IP e i dati tecnici della richiesta per poterti rispondere e per la sicurezza.",
    ],
  },
  {
    titolo: 'Con un account',
    testo: [
      'Salviamo quello che serve al gioco: la tua email, il nome utente, il miglior punteggio e il risultato delle partite (lunghezze da indovinare, scarti e data). Se scegli una password, Supabase ne conserva solo una versione cifrata che non possiamo leggere. Supabase registra anche data degli accessi e indirizzo IP, per la sicurezza.',
      "Se accedi con Google, Google ci comunica la tua email, il nome e l'immagine del profilo. Non riceviamo la tua password e non leggiamo altri dati del tuo account Google. Il nome utente iniziale viene assegnato in automatico e può contenere la prima parte della tua email: puoi cambiarlo dal profilo.",
    ],
  },
  {
    titolo: 'A cosa servono',
    testo: [
      "L'email serve per accedere, per confermare la registrazione e per recuperare la password. Il nome utente e il miglior punteggio compaiono nella classifica pubblica. Le partite servono a mostrarti il resoconto e a calcolare la classifica della settimana.",
      'Trattiamo i dati dell’account per darti il servizio che chiedi quando ti registri. I dati tecnici e le statistiche delle visite servono al nostro interesse a tenere il sito sicuro e a capire quanto viene usato.',
      'Email e nome utente sono necessari per avere un account; se non vuoi darli puoi giocare da ospite. Non prendiamo decisioni automatizzate su di te.',
      'Non vendiamo i dati, non li usiamo per pubblicità e non li condividiamo con nessuno oltre ai servizi qui sotto.',
    ],
  },
  {
    titolo: 'Dove sono conservati',
    testo: [
      "Account e punteggi sono conservati su Supabase, il servizio che gestisce gli accessi e il database. Il sito è ospitato su Vercel. L'accesso con Google passa da Google.",
      'Questi fornitori possono trattare i dati anche fuori dall’Unione europea, per esempio negli Stati Uniti. I contratti di Supabase e Vercel prevedono per questo le clausole contrattuali standard approvate dalla Commissione europea.',
    ],
  },
  {
    titolo: 'Per quanto tempo',
    testo: [
      'Conserviamo i dati dell’account finché l’account esiste. Quando lo elimini, email, nome utente, punteggi e partite vengono cancellati subito dal database. Eventuali copie di sicurezza e registri tecnici dei fornitori seguono i loro tempi di conservazione.',
    ],
  },
  {
    titolo: 'Statistiche delle visite',
    testo: [
      "Usiamo Vercel Web Analytics per sapere quante persone visitano il sito e quali pagine aprono. Per ogni visita registra data e ora, pagina, sito di provenienza, zona geografica approssimativa, tipo di dispositivo, sistema operativo e browser.",
      "Secondo Vercel questi dati sono anonimi e non sono collegati a una persona o a un indirizzo IP. Chi visita è riconosciuto da un codice ricavato dalla richiesta, che viene scartato dopo 24 ore. Il servizio non usa cookie di terze parti e non segue le persone su altri siti.",
    ],
  },
  {
    titolo: 'Cookie e memoria del browser',
    testo: [
      "Non usiamo cookie di profilazione. Il browser conserva solo la sessione di accesso, per non chiederti la password a ogni visita, la calibrazione del metro e una copia delle pagine visitate, per aprirle più in fretta. Sono dati tecnici necessari al sito, quindi non ti chiediamo un consenso.",
    ],
  },
  {
    titolo: 'I tuoi diritti',
    testo: [
      'Dal profilo puoi cambiare il nome utente, scaricare tutti i tuoi dati ed eliminare l’account con i punteggi e le partite, da solo e in qualsiasi momento.',
      'Hai anche diritto a chiedere la correzione dei dati, a limitarne l’uso e a opporti ai trattamenti basati sul nostro interesse. Per queste richieste scrivi all’indirizzo indicato in “Chi tratta i dati”: rispondiamo entro un mese.',
      'Puoi creare un account se hai almeno 14 anni. Se scopriamo un account di una persona più giovane, lo eliminiamo.',
      'Se pensi che i tuoi dati non siano trattati correttamente puoi fare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-16 pt-10 md:pt-16">
        <h1 className="cifre entra text-[clamp(3.4rem,14vw,7rem)]">Privacy</h1>
        <p className="entra mt-3 max-w-[60ch] text-lg text-grafite">
          Guess the Length raccoglie il minimo indispensabile per far funzionare account e classifica.
        </p>

        <div className="mt-10 grid gap-8 border-t border-riga pt-8">
          {sezioni.map((s) => (
            <section key={s.titolo}>
              <h2 className="text-2xl font-extrabold">{s.titolo}</h2>
              {s.testo.map((t) => (
                <p key={t} className="mt-2 max-w-[65ch] leading-relaxed text-grafite">
                  {t}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className="btn btn-linea btn-piccolo">
            Scrivici un’email
          </a>
          <Link href="/" className="btn btn-linea btn-piccolo">
            Home
          </Link>
        </div>

        <p className="mt-8 text-sm text-sbiadito">Ultimo aggiornamento: 23 dicembre 2026</p>
      </main>
    </>
  )
}

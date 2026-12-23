# Checklist del sito: Guess the Length

Verifica del 23 dicembre 2026 su codice e build locale. Il sito online non è stato toccato.
La parte legale è un orientamento, non una consulenza: questo file non certifica che il sito sia a norma.

**Etichette attive:** `TUTTI`, `SEO`, `DATI`, `ACCOUNT`, `BACKEND`, `EMAIL`.
**Non attive:** `TRACCIA` (Vercel Web Analytics non usa cookie di terze parti e dà dati aggregati), `ESTERNI` (font ospitati dal sito), `IVA`, `SOCIETA`, `VENDITA`, `PRODOTTI`, `CMS`, `NEWSLETTER`, `UTENTI` (di pubblico c'è solo il nome utente), `AI`, `LINGUE`, `MIGRAZIONE`.

**Esiti:** ✅ fatto · 🔧 da fare · 👤 serve Christian

## Prima di iniziare

| Voce | Esito | File o prova |
|---|---|---|
| Obiettivo unico | ✅ | La home porta alla partita (`app/page.tsx`) |
| Dominio | 👤 | Il sito usa `vercel.app`. Con un dominio proprio: intestarlo a sé, rinnovo automatico e 2FA |
| Nome verificato | 👤 | Controllare che non sia un marchio registrato |
| Inventario di dati e servizi | ✅ | Supabase, Vercel e Google, descritti in `app/privacy/page.tsx` |
| Raccogliere meno dati possibile | ✅ | Email, nome utente, punteggi e partite. Da ospite non si salva il punteggio |
| Accessi documentati | 👤 | Supabase, Vercel, GitHub e Google Cloud in un password manager |

## Privacy e cookie

| Voce | Esito | File o prova |
|---|---|---|
| Titolare e contatto | ✅ | `app/privacy/page.tsx`, «Chi tratta i dati» |
| Base giuridica per finalità | ✅ | `app/privacy/page.tsx`, «A cosa servono» |
| Principi, privacy by design | 👤 | Dati ridotti al minimo nel codice. Allineare il database con gli script `supabase-*.sql`, nell'ordine del README |
| Informativa completa | ✅ | `app/privacy/page.tsx`: titolare, finalità, basi, conservazione, trasferimenti, diritti e reclamo al Garante. Consigliata la rilettura di un professionista |
| Link vicino ai form | ✅ | `app/register/page.tsx`, `app/login/page.tsx` e footer |
| Minori | ✅ | Account dai 14 anni, dichiarato in registrazione, termini e informativa. L'età non viene verificata |
| Procedura per le richieste | 👤 | Scaricare e cancellare si fa dal profilo, il resto per email. Controllare la casella e rispondere entro un mese |
| Accesso, copia, portabilità | ✅ | «Scarica i miei dati» in `app/profile/page.tsx`, `lib/account.ts` |
| Cancellazione | ✅ | `app/api/account/route.ts`, `__tests__/security/account.test.ts`. Provata con un Supabase simulato |
| DPA con i fornitori | 👤 | Supabase: è compreso nei termini. Vercel: il testo cita i piani Pro ed Enterprise, verificare il proprio |
| Dati fuori dal SEE | 👤 | Clausole standard citate nell'informativa. Controllare la regione del progetto Supabase |
| Registro dei trattamenti | 👤 | Valutare se serve e compilarlo |
| Misure di sicurezza | 👤 | Vedi «Sicurezza» |
| Data breach | 👤 | Scrivere chi fa cosa e dove annotare gli incidenti |
| Cancellazione automatica | 👤 | I dati restano finché esiste l'account. Decidere se cancellare quelli inattivi |
| Cookie tecnici citati | ✅ | `app/privacy/page.tsx`, «Cookie e memoria del browser» |
| Analytics senza banner | ✅ | Descrizione confrontata con la [documentazione di Vercel](https://vercel.com/docs/analytics/privacy-policy) |

## Altri obblighi

| Voce | Esito | File o prova |
|---|---|---|
| Licenze di immagini, font e librerie | 👤 | Font da Google Fonts. Confermare l'origine di icone e grafica |
| Persone riconoscibili | ✅ | Nessuna foto di persone |
| Termini di servizio | 👤 | Creati in `app/terms/page.tsx`. Da rileggere; manca la legge applicabile |

## Sicurezza

| Voce | Esito | File o prova |
|---|---|---|
| HTTPS forzato | ✅ | Gestito da Vercel; header HSTS presente nella build |
| 2FA | 👤 | GitHub, Vercel, Supabase, Google ed email |
| Nessun segreto su Git | ✅ | Cronologia controllata: solo una chiave `anon`, che è pubblica. `.env` in `.gitignore` |
| File riservati | ✅ | `public/` contiene solo grafica, manifest e service worker |
| Header di sicurezza | ✅ | `next.config.js`; tolti `X-Powered-By` e, in produzione, `unsafe-eval` |
| Dipendenze | 🔧 | Lockfile presente. Aggiornamenti periodici e avvisi Dependabot da attivare su GitHub |
| Validazione lato server | 👤 | API: `lib/api-security.ts`. Database: allineare con gli script `supabase-*.sql` |
| SQL injection | ✅ | Solo client Supabase con parametri; `__tests__/security/sql-injection.test.ts` |
| XSS | ✅ | Escape di React; `__tests__/security/xss.test.ts` |
| CSRF | ✅ | Controllo dell'origine e token nell'intestazione, non in un cookie; `account.test.ts` |
| Permessi lato server | 👤 | L'API ricava l'utente solo dal token. Database: come la riga precedente |
| Database e regole RLS | 👤 | Script provati in sequenza su un Postgres locale. Confrontarli con le regole attive in Supabase |
| Rate limiting | 👤 | API: `lib/rate-limit.ts`. Accesso ed email: controllare i limiti in Supabase |
| CORS, debug, stack trace | ✅ | Errori generici da `lib/api-security.ts` |
| SSRF | ✅ | Il server non scarica URL forniti dagli utenti |
| Antispam | 👤 | Valutare il CAPTCHA di Supabase se arrivano registrazioni false |
| Hash delle password | ✅ | Gestito da Supabase Auth |
| Password lunghe | 👤 | Minimo 8 caratteri, incolla consentito. Allineare Supabase e attivare il blocco delle password note |
| Sessioni | 👤 | Logout reale; il cambio password chiude le altre sessioni. Controllare la durata in Supabase |
| Reset password | 👤 | `app/forgot-password`, `app/reset-password`, messaggio uguale per ogni email. Aggiungere `/reset-password` e `/auth/verify` ai Redirect URLs |
| Verifica dell'email | 👤 | Il codice la gestisce. Controllare che «Confirm email» sia attivo |
| Backup con ripristino provato | 👤 | Verificare cosa offre il piano Supabase e provare un ripristino |
| Piano per gli incidenti | 👤 | Vedi «Data breach» |
| Log | ✅ | L'API registra solo codici di errore, senza email né password |

## Email

| Voce | Esito | File o prova |
|---|---|---|
| SPF, DKIM, DMARC | 👤 | Servono con un dominio e un SMTP propri |
| Servizio di invio | 👤 | Configurare un SMTP in Supabase e provare conferma e reset su Gmail e Outlook |

## Accessibilità e usabilità

| Voce | Esito | File o prova |
|---|---|---|
| Funziona da telefono | 👤 | Provato in Chrome a 375 px, senza scorrimento laterale. Manca un telefono vero |
| Tastiera e focus visibile | ✅ | Tab raggiunge tutti i comandi, con focus visibile, su 9 pagine; il metro si usa con le frecce (e2e) |
| Contrasto | ✅ | Schiarito il testo secondario più tenue in `app/globals.css`, misurato nel browser su 9 pagine: nessun testo sotto il minimo |
| Testo alternativo | ✅ | Nessuna immagine `<img>`: grafica in SVG e CSS |
| HTML semantico, un `h1` | ✅ | Controllato nel browser su accesso, registrazione, password, termini, privacy e 404 |
| Lingua dichiarata | ✅ | `app/layout.tsx` |
| Form | ✅ | Etichette, errori annunciati, conferma e `autocomplete` |
| Zoom al 200% | ✅ | Nessuno scorrimento laterale a 320 px, cioè 640 px con zoom al 200% |
| Animazioni ridotte | ✅ | `prefers-reduced-motion` in `app/globals.css` |
| Pagina 404 | ✅ | `app/not-found.tsx` |
| Caricamento, errore, vuoto | ✅ | Presenti in profilo, classifica e nuove pagine |
| Testi riletti | ✅ | Riletti quelli nuovi o modificati |

## Prestazioni

| Voce | Esito | File o prova |
|---|---|---|
| Immagini e lazy loading | ✅ | Nessuna immagine pesante |
| Core Web Vitals | 🔧 | Da misurare sul sito online con PageSpeed Insights |
| Font | ✅ | Ospitati dal sito con `next/font` |
| JavaScript ridotto | ✅ | 163-170 kB al primo caricamento, poche dipendenze |
| Cache, compressione, CDN | ✅ | Gestiti da Vercel |

## SEO e condivisione

| Voce | Esito | File o prova |
|---|---|---|
| Niente `noindex` sulle pagine pubbliche | ✅ | `noindex` solo su profilo, resoconto, password e verifica |
| Title e description | ✅ | `layout.tsx` di ogni pagina |
| Sitemap e robots | ✅ | `app/sitemap.ts`, `app/robots.ts` |
| Canonical | ✅ | Su gioco, classifica, accesso, registrazione, privacy e termini |
| Search Console | 👤 | Collegare il sito e inviare la sitemap |
| Contenuto senza JavaScript | ✅ | Pagine prerenderizzate nella build |
| Anteprima social e favicon | ✅ | Immagine verificata dall'e2e |

## Pubblicazione

| Voce | Esito | File o prova |
|---|---|---|
| Ambiente di prova | 👤 | Usare un progetto Supabase separato per le anteprime |
| Codice su Git e ritorno indietro | ✅ | Git e rollback di Vercel |
| Chrome, Safari e Firefox | 👤 | Provato solo Chrome |
| Form provati in produzione | 👤 | Dopo la pubblicazione: registrazione, reset, esportazione ed eliminazione con un account di prova |
| Test automatici | ✅ | Jest e Playwright |
| Tetti di spesa e avvisi | 👤 | Pannelli di Vercel e Supabase |

## Dopo il lancio

👤 Monitoraggio di uptime ed errori; ogni settimana aggiornamenti di sicurezza; ogni mese email di prova e Search Console; ogni 3 mesi ripristino di un backup; ogni 6 mesi rilettura dell'informativa e degli accessi.

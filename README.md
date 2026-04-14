# Eleva Tu Yoga 1:1

**Mariateresa Linsalata** — Guida trilingue per insegnanti di yoga con Sequence Builder integrato.

---

## Stack

- **React 18** + **TypeScript**
- **Vite** — build tool
- **React Router v6** — routing
- **Claude API** — traduzione automatica in-app (IT / EN / ES)

---

## Struttura del progetto

```
eleva-tu-yoga/
├── public/
│   └── content.json          ← TUTTO IL CONTENUTO — modifica solo questo
├── src/
│   ├── components/
│   │   ├── UI.tsx            ← componenti riutilizzabili (PageHeader, Accordion, Timeline...)
│   │   ├── EditModal.tsx     ← modale editing + traduzione AI
│   │   └── Sidebar.tsx       ← navigazione + lang switcher
│   ├── pages/
│   │   ├── GuidaPages.tsx    ← tutte le pagine della guida
│   │   └── BuilderPage.tsx   ← /builder — sequence builder
│   ├── hooks/
│   │   ├── useContent.ts     ← carica content.json
│   │   └── useTranslate.ts   ← magic AI translation via Claude API
│   ├── i18n/
│   │   └── useLang.ts        ← global language state (IT/EN/ES)
│   ├── types/
│   │   └── content.ts        ← TypeScript types per content.json
│   ├── styles/
│   │   └── globals.css       ← CSS variables + base styles
│   ├── App.tsx               ← router + layout
│   └── main.tsx              ← entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Setup locale

### 1. Prerequisiti

- Node.js >= 18 ([nodejs.org](https://nodejs.org))
- npm >= 9

### 2. Installa le dipendenze

```bash
cd eleva-tu-yoga
npm install
```

### 3. Avvia in sviluppo

```bash
npm run dev
```

Apri [http://localhost:5173](http://localhost:5173)

### 4. Build di produzione

```bash
npm run build
```

I file ottimizzati saranno in `/dist`.

---

## Aggiornare il contenuto

**Tutto il testo dell'app vive in `public/content.json`.**

Non devi toccare il codice React per aggiornare testi, aggiungere classi o nuove sezioni.

### Aggiungere una nuova classe

Vai in `sections.classi.list` e aggiungi un oggetto seguendo questa struttura:

```json
{
  "id": "c7",
  "level": { "it": "Intermedia", "en": "Intermediate", "es": "Intermedia" },
  "peak_pose": "Pincha Mayurasana",
  "theme": {
    "title": { "it": "Titolo tema", "en": "Theme title", "es": "Título tema" },
    "sutra": "Yoga Sūtra ...",
    "quote": {
      "it": "Citazione in italiano",
      "en": "Quote in English",
      "es": "Cita en español"
    }
  },
  "phases": [
    {
      "time": "5 min",
      "title": { "it": "Nome fase", "en": "Phase name", "es": "Nombre fase" },
      "text": { "it": "...", "en": "...", "es": "..." }
    }
  ]
}
```

### Aggiungere una sezione teorica

Aggiungi un oggetto in `sections` con questa struttura minima:

```json
"nuova_sezione": {
  "nav": { "it": "Nome nav", "en": "Nav name", "es": "Nombre nav" },
  "tag": { "it": "Tag", "en": "Tag", "es": "Tag" },
  "title": { "it": "Titolo", "en": "Title", "es": "Título" },
  "description": { "it": "...", "en": "...", "es": "..." },
  "accordion": [
    {
      "id": "a1",
      "title": { "it": "...", "en": "...", "es": "..." },
      "body": { "it": "...", "en": "...", "es": "..." }
    }
  ]
}
```

Poi aggiungi la route in `App.tsx` e il componente in `GuidaPages.tsx`.

### Formattazione testo

| Effetto | Sintassi |
|---------|----------|
| Grassetto | `<strong>testo</strong>` |
| Corsivo | `<em>testo</em>` |
| A capo | `\n` |
| Entrambi | `<strong>testo</strong> normale` |

---

## Magic editing (Claude API)

Nell'app, passa il mouse su qualsiasi blocco di testo → appare ✏ → clicca → modifica → **"Salva e traduci"**.

Claude traduce automaticamente nelle altre due lingue.

**Come funziona:** `src/hooks/useTranslate.ts` chiama `https://api.anthropic.com/v1/messages` con il testo modificato e il prompt di traduzione. La risposta JSON viene applicata a tutte e tre le versioni linguistiche.

> **Nota:** il magic editing funziona solo online (richiede la Claude API). Le modifiche fatte in-app non vengono salvate nel `content.json` — sono in memoria. Per rendere permanente una modifica, aggiorna `content.json` direttamente.

---

## Routes

| Route | Descrizione |
|-------|-------------|
| `/` | Redirect a `/filosofia` |
| `/filosofia` | Filosofia di insegnamento |
| `/struttura` | Struttura di una classe |
| `/biomeccanica` | Principi di biomeccanica |
| `/sequenziazione` | Arte di sequenziare |
| `/classi` | Sequenze complete (classi 1–6) |
| `/online` | Yoga online |
| `/feedback` | Note e feedback |
| `/builder` | Sequence Builder |

---

## Deploy su Vercel (raccomandato)

```bash
# 1. Installa Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Aggiornamenti futuri
vercel --prod
```

Oppure collega il repository GitHub a [vercel.com](https://vercel.com) per deploy automatico ad ogni `git push`.

---

## GitHub — struttura consigliata

```
main          ← produzione stabile
├── dev       ← sviluppo attivo
└── content   ← branch solo per aggiornamenti content.json
```

Quando aggiorni solo il contenuto, lavora sul branch `content` e fai merge in `main`.

---

## Roadmap futura

- [ ] Persistenza delle modifiche in-app (salva su file o database)
- [ ] Export PDF dal builder con jsPDF
- [ ] Sezione audio/pronuncia asana in sanscrito
- [ ] Modalità offline (Service Worker)
- [ ] Dark mode

---

*Progetto di Mariateresa Linsalata — Eleva Tu Yoga 1:1 © 2026*

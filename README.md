# Portfolio — Matteo Cigognini

Portfolio personale e blog, riscritto in **TypeScript** con un restyling grafico completo: tema scuro, accenti arancioni, animazioni leggere e sito bilingue (italiano / inglese).

🔗 **Online:** [matteocigognini.it](https://matteocigognini.it)

## Indice

- [Funzionalità](#funzionalità)
- [Stack](#stack)
- [Requisiti](#requisiti)
- [Avvio rapido](#avvio-rapido)
- [Script disponibili](#script-disponibili)
- [Struttura del progetto](#struttura-del-progetto)
- [Come funziona](#come-funziona)
  - [Lingue (i18n)](#lingue-i18n)
  - [Blog in Markdown](#blog-in-markdown)
  - [Dati tipizzati](#dati-tipizzati)
  - [Pagine legali](#pagine-legali)
  - [Google Analytics e consenso cookie](#google-analytics-e-consenso-cookie)
- [Aggiungere contenuti](#aggiungere-contenuti)
- [Convenzioni](#convenzioni)
- [Deploy](#deploy)

## Funzionalità

- **Home** con presentazione, stack tecnologico (in uso e in studio), lavori, progetti personali e ultimi articoli.
- **Pagina progetti** e **blog** con elenco articoli e pagina di dettaglio.
- **Due lingue** con URL dedicati (`/it/...`, `/en/...`), redirect automatico alla lingua del browser e selettore di lingua che mantiene la pagina corrente.
- **Articoli in Markdown** con front-matter, supporto GFM, evidenziazione del codice, tempo di lettura stimato e barra di avanzamento della lettura.
- **Generazione statica**: tutte le pagine (anche ogni articolo in ogni lingua) sono pre-renderizzate in fase di build.
- **SEO**: metadati e Open Graph per ogni pagina, `alternates` tra le lingue, metadati di tipo `article` per i post, sitemap e robots.txt.
- **Privacy e cookie policy** in Markdown e **Google Analytics 4** caricato solo dopo il consenso dell'utente (GDPR).
- **Animazioni** di comparsa allo scroll, card con effetto “spotlight” al passaggio del mouse, marquee infinito; il contenuto resta visibile anche senza JavaScript.

## Stack

| Ambito       | Tecnologie                                                            |
| ------------ | --------------------------------------------------------------------- |
| Framework    | [Next.js 15](https://nextjs.org) (App Router) · React 19              |
| Linguaggio   | TypeScript in modalità `strict`                                       |
| Stile        | CSS Modules + `globals.css` · font Mona Sans e JetBrains Mono         |
| Icone        | FontAwesome                                                           |
| Markdown     | gray-matter · remark (+ GFM) · rehype · highlight.js                  |
| Analytics    | Google Analytics 4, con banner di consenso                            |
| Hosting      | [Vercel](https://vercel.com)                                          |

## Requisiti

- **Node.js** 18.18 o superiore (consigliato 20+)
- **npm**

## Avvio rapido

```bash
git clone https://github.com/MatteoCigognini/portfolio-ts.git
cd portfolio-ts
npm install
npm run dev
```

Per provare Google Analytics in locale crea un file `.env.local` (escluso da git) con l'ID di misurazione:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Senza questa variabile il sito funziona normalmente, senza analytics e senza banner dei cookie.

Apri [http://localhost:3000](http://localhost:3000): verrai reindirizzato a `/it` o `/en` in base alla lingua del browser.

## Script disponibili

| Comando             | Descrizione                                                   |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Server di sviluppo con hot reload                             |
| `npm run build`     | Build di produzione (include il controllo dei tipi)           |
| `npm run start`     | Avvia la build di produzione (dopo `npm run build`)           |
| `npm run typecheck` | Solo controllo dei tipi, senza build                          |

## Struttura del progetto

```
app/
  [lang]/                        # tutte le pagine sono localizzate (it / en)
    layout.tsx                   # root layout: <html lang>, font, sfondo, metadati di base
    page.tsx                     # home
    projects/page.tsx            # progetti personali
    blog/page.tsx                # elenco articoli
    blog/post/[segmentName]/     # dettaglio articolo
    privacy/page.tsx             # privacy e cookie policy
    dictionaries/                # testi dell'interfaccia: it.json, en.json
    dictionaries.ts              # caricamento dei dizionari e tipo `Dictionary`
  components/                    # Header, Footer, Section, Cards, Marquee, Reveal, Blog, Analytics, LegalPage, Prose...
  layout.tsx, not-found.tsx      # layout minimo e pagina 404 fuori dalla lingua
  globals.css                    # variabili, reset e stili globali
data/                            # lavori, progetti, tecnologie, social, autori, categorie
lib/
  i18n.ts                        # lingue supportate e type guard `isLocale`
  getPageContext.ts              # valida la lingua e carica il dizionario per ogni pagina
  posts.ts                       # lettura degli articoli Markdown
  legal.ts                       # lettura delle pagine legali Markdown
  markdown.ts                    # conversione Markdown → HTML condivisa (remark/rehype)
  analytics.ts                   # ID di Google Analytics e costanti del consenso
  seo.ts                         # URL assoluti, canonical e hreflang
utils/                           # formattazione di date e testi
posts/it, posts/en              # articoli del blog per lingua (.md con front-matter)
content/legal/it, content/legal/en  # pagine legali per lingua (privacy.md)
public/images/                   # immagini di profilo, lavori, progetti, tecnologie, post
types/                           # tipi condivisi (Work, Project, PostMeta...)
middleware.ts                    # redirect alla lingua preferita del browser
```

Gli import usano l'alias `@/` che punta alla radice del progetto (es. `@/lib/posts`).

## Come funziona

### Lingue (i18n)

- Le lingue supportate sono definite in [`lib/i18n.ts`](lib/i18n.ts) (`LOCALES`, `DEFAULT_LOCALE`).
- [`middleware.ts`](middleware.ts) intercetta ogni URL senza prefisso di lingua e reindirizza in base all'header `Accept-Language` (es. `/projects` → `/it/projects`). File statici, `/_next` e `/api` sono esclusi.
- Ogni pagina chiama `getPageContext(params)`, che valida la lingua (404 se non supportata) e restituisce il dizionario.
- **`it.json` è la fonte di verità**: il tipo `Dictionary` è ricavato da questo file e `en.json` deve rispettarne la struttura (`satisfies Dictionary`). Una chiave mancante o in più fa fallire il type-check.

### Blog in Markdown

Gli articoli sono file in una cartella per lingua, [`posts/it/`](posts/it/) e [`posts/en/`](posts/en/).
- **Il nome del file è l'id** dell'articolo: un articolo tradotto ha lo stesso nome di file in entrambe le cartelle, ed è così che le traduzioni vengono collegate (selettore di lingua, hreflang, sitemap).
- **Lo `slug` del front-matter è la URL**, tradotta in ogni lingua: `posts/en/la-mia-storia.md` con `slug: "my-story"` è servito su `/en/blog/post/my-story`. Se manca si usa l'id; due articoli della stessa lingua con lo stesso slug fanno fallire la build.
- Una URL con lo slug sbagliato per la lingua (l'id del file o lo slug di un'altra lingua) fa un redirect permanente a quella corretta, così cambiare uno slug non rompe i vecchi link.

Ogni lingua mostra solo gli articoli presenti nella sua cartella: se manca la traduzione, in quella lingua l'articolo non compare (e la sua pagina dà 404).
[`lib/posts.ts`](lib/posts.ts) li legge con gray-matter, li converte in HTML con remark/rehype e calcola il tempo di lettura (250 parole al minuto).
Gli URL assoluti di `matteocigognini.it` nel campo `image` vengono resi relativi, così le immagini vengono servite da `public/` anche in locale.

### Dati tipizzati

Lavori, progetti, tecnologie, social, autori e categorie sono array tipizzati in [`data/`](data/), con i tipi in [`types/index.ts`](types/index.ts).
Le **descrizioni** di lavori e progetti non stanno nei dati ma nei dizionari, perché sono tradotte.

### Pagine legali

La privacy e cookie policy è scritta in Markdown in [`content/legal/it/privacy.md`](content/legal/it/privacy.md) e [`content/legal/en/privacy.md`](content/legal/en/privacy.md), servita su `/<lang>/privacy`.
[`lib/legal.ts`](lib/legal.ts) la legge con la stessa pipeline Markdown del blog ([`lib/markdown.ts`](lib/markdown.ts)) e lo stesso stile tipografico ([`Prose.module.css`](app/components/Prose/Prose.module.css)), ma fuori dal blog: non compare nell'elenco articoli e non ha categoria né autore.
Il front-matter contiene `title`, `description` e `updated` (data `YYYY-MM-DD` mostrata in cima alla pagina): **aggiorna `updated` a ogni modifica del testo**.

### Google Analytics e consenso cookie

[`Analytics`](app/components/Analytics/Analytics.tsx) è montato nel layout e si attiva solo se è impostata `NEXT_PUBLIC_GA_ID`.
- Al primo accesso mostra un banner: **lo script di Google viene caricato solo dopo "Accetta"**, quindi senza consenso non partono cookie né richieste verso Google.
- La scelta è salvata in `localStorage` (`cookie-consent`) e si può cambiare dal link "Preferenze cookie" nel footer; se il consenso viene revocato la pagina si ricarica per scaricare GA.
- Le pagine viste durante la navigazione lato client sono tracciate dalla misurazione avanzata di GA4 (cambi di cronologia del browser).

Se aggiungi altri servizi di terze parti (embed, font esterni, altri tracker), aggiorna anche la cookie policy.

## Aggiungere contenuti

### Un lavoro o un progetto

1. Aggiungi una voce in [`data/works.ts`](data/works.ts) o [`data/projects.ts`](data/projects.ts).
2. Se `showImage: true`, metti l'immagine in `public/images/works/` o `public/images/projects/`.
3. Aggiungi la descrizione in **entrambi** i dizionari, sotto `works.items.<slug>.description` o `projects.items.<slug>.description`.

### Un articolo

Crea `posts/it/<id>.md` e, per la versione inglese, `posts/en/<id>.md` con lo stesso nome di file (lo `slug` invece va tradotto):

```markdown
---
title: "Titolo dell'articolo"
slug: "slug-articolo"         # URL dell'articolo in questa lingua
category: "debugging"         # uno degli slug in data/categories.ts
description: "Breve descrizione, usata anche per SEO e anteprime"
image: "/images/posts/slug-articolo/cover.webp"
author: "cigognini.matteo"    # nickname di un autore in data/authors.ts
tags: ["next.js", "typescript"]
date: "2025-02-16"            # formato YYYY-MM-DD, usato per l'ordinamento
updated: "2025-03-01"         # facoltativo: ultimo aggiornamento, per sitemap e Open Graph
---

Contenuto in Markdown...
```

L'articolo compare automaticamente nella home, nel blog e viene pre-renderizzato in tutte le lingue alla build successiva.

### Un testo dell'interfaccia

Modifica [`app/[lang]/dictionaries/it.json`](app/[lang]/dictionaries/it.json) e la stessa chiave in `en.json`. Con `npm run typecheck` verifichi che le due strutture coincidano.

### Una nuova lingua

1. Aggiungi il codice in `LOCALES` ([`lib/i18n.ts`](lib/i18n.ts)).
2. Crea il dizionario `app/[lang]/dictionaries/<codice>.json` e registralo in [`dictionaries.ts`](app/[lang]/dictionaries.ts).
3. Aggiungi il formato data in `INTL_LOCALES` ([`utils/dateUtils.ts`](utils/dateUtils.ts)) e la lingua in `alternates` del layout.

TypeScript segnala ogni punto in cui la nuova lingua manca.

## Convenzioni

- Ogni componente ha il proprio file `.module.css` nella stessa cartella.
- I componenti sono **Server Component** di default; solo quelli interattivi (header, barra di lettura, copia email, card spotlight, animazioni di comparsa, banner dei cookie) usano `'use client'`.
- I moduli che leggono dal disco (`lib/posts.ts`, `lib/legal.ts`, `lib/getPageContext.ts`, `dictionaries.ts`) importano `server-only`, così non possono finire nel bundle del browser.
- Le funzioni di utilità sono documentate con JSDoc in italiano.

## Deploy

Il sito è pubblicato su [Vercel](https://vercel.com), collegato al repository GitHub: ogni push su `master` fa un nuovo deploy.

Variabili d'ambiente da impostare in **Settings → Environment Variables** del progetto Vercel:

| Variabile           | Descrizione                                                          |
| ------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_GA_ID` | ID di misurazione di Google Analytics 4 (`G-XXXXXXXXXX`); facoltativa |

Essendo `NEXT_PUBLIC_*`, il valore viene inserito nel bundle in fase di build: dopo averla aggiunta o cambiata serve un nuovo deploy.

Essendo un'app Next.js standard, funziona anche su qualsiasi server Node con:

```bash
npm run build
npm run start
```

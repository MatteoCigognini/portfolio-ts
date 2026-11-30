---
title: "La mia storia: da Minecraft a Software Engineer"
slug: "la-mia-storia"
category: "engineering-leadership"
description: "Il mio percorso da Software Engineer: dalle prime mod di Minecraft a unico responsabile tecnico di una piattaforma e-commerce internazionale con oltre 500.000 prodotti in 40 lingue, fino ai progetti su AI e SaaS multitenant."
image: "https://matteocigognini.it/images/posts/la-mia-storia/cover.webp"
author: "cigognini.matteo"
tags: []
date: "2026-11-30"
---

# La mia storia: da Minecraft a Software Engineer

![La mia storia da Software Engineer](https://matteocigognini.it/images/posts/la-mia-storia/cover.webp)

Mi piace prendere un problema di business, capirlo a fondo e portarlo in produzione con le mie mani: dall'idea al deploy, e poi restare a farlo funzionare. In questo articolo racconto come ci sono arrivato e cosa ho costruito in otto anni di lavoro su un unico grande progetto.

---

## In breve

- **8 anni** sullo stesso progetto, da unico responsabile tecnico
- **500.000+ prodotti** a catalogo su due piattaforme e-commerce
- **40 lingue** e più mercati europei, con valute e aliquote IVA diverse
- **~150.000 €** di ordini al mese che passano dal software che ho scritto

---

## 2009 – La curiosità di capire "cosa c'è dietro"

Avevo nove anni quando ho scoperto **Minecraft** e, poco dopo, il mondo delle mod. Non mi bastava giocare: volevo capire come funzionava e modificarlo. Passavo ore a provare e riprovare finché qualcosa non funzionava. È stato il mio primo contatto con la logica della programmazione, e anche con l'abitudine che mi porto dietro ancora oggi: non fermarmi finché non ho capito il problema fino in fondo.

---

## 2014–2019 – La formazione tecnica

All'**ITIS G. Feltrinelli** ho seguito l'indirizzo di **Informatica e Telecomunicazioni**, dove ho capito che la programmazione poteva diventare un lavoro. Nel 2017 ho conseguito la certificazione **Cisco IT Essentials**.

In quegli anni ho costruito i miei primi siti, le prime webapp e qualche piccola app mobile. Più la sfida era complessa, più mi divertiva. E nel 2018, ancora prima del diploma, ho iniziato a lavorare.

---

## 2018 – Oggi: da un progetto web a un'intera infrastruttura

Nel 2018 entro in **Sognando Casa**, una piccola azienda che vende piastrelle e materiali per la casa. Ho preso in mano un progetto web esistente e, anno dopo anno, l'ho riscritto e fatto crescere fino a diventare **l'intera infrastruttura tecnica di un rivenditore internazionale**.

Ero (e sono) l'unico sviluppatore. Questo significa che ogni componente l'ho progettato, scritto, messo online e mantenuto io. Il mio ruolo oggi è quello di **Software Engineer & Technical Owner**: non solo scrivo codice, ma prendo le decisioni architetturali e rispondo del funzionamento dell'intero sistema.

### E-commerce internazionale su larga scala

Due piattaforme con oltre **500.000 prodotti in 40 lingue**, su più mercati europei con valute e aliquote IVA diverse. Sono costruite con **Next.js e React**, con rendering lato server e caching, routing multi-dominio che riconosce il mercato del visitatore, SEO tecnico e dati strutturati. Con un catalogo di queste dimensioni, ottimizzare query e cache non è un dettaglio: è la differenza tra un sito che regge e uno che crolla.

### Un gestionale ordini costruito su misura

Il gestionale, in **PHP 8 e CodeIgniter 4**, copre l'intero ciclo di vita di un ordine:

> ordine → pagamento → ordine al fornitore → trasferimento a magazzino → DDT e spedizione multi-corriere → fatturazione → segnalazioni di rottura e rimborsi

Qui ho imparato quanto conta la precisione quando il software tocca i soldi: gli importi sono gestiti in **centesimi interi** per evitare errori di arrotondamento, e ogni ordine ha una **timeline degli eventi** e un **audit** completo. Fatture, proforma e documenti di sdoganamento vengono generati in automatico.

### Catalogo, prezzi e automazioni

- Digitalizzazione dei cataloghi dei fornitori
- Monitoraggio dei prezzi di mercato dei competitor
- Campagne sconto ed email automatiche
- Elaborazione automatica delle immagini: ritaglio, generazione delle immagini mancanti e creazione di texture

### Cloud e infrastruttura su AWS

Gestisco in autonomia le **API REST** e l'infrastruttura **AWS**: EC2, Elastic Beanstalk, Load Balancer, WAF, Route 53, CloudFront, S3 e nginx. I servizi Node girano in cluster con **riavvii graduali**, così un deploy non interrompe mai il servizio.

### Integrazioni e sicurezza

Pagamenti con **Revolut Merchant**, **Meta Conversions API** lato server con deduplica degli eventi, **Google Analytics 4**, **Trustpilot** e conformità **GDPR**. Sul fronte sicurezza: cookie httpOnly e **rate limiting anti brute-force** su doppia chiave (IP + account).

### Qualità prima di tutto

Uno dei lavori di cui vado più fiero è un **audit sistematico del flusso ordini**: ho individuato e risolto **25 anomalie**, analizzando per ciascuna l'impatto sul business. È il tipo di lavoro che non si vede da fuori, ma che fa la differenza tra un sistema che "funziona quasi sempre" e uno di cui ci si può fidare.

---

## 2026 – AI e prodotti SaaS

Dopo otto anni a costruire software per un unico business, ho iniziato a trasformare quell'esperienza in prodotti nuovi.

### Dimora Chat Assistant

Un **assistente AI sul catalogo prodotti**: un widget conversazionale con ricerca in linguaggio naturale, costruito con **Next.js 16, TypeScript, OpenAI Responses API e MySQL**. Usa il **tool calling** per interrogare il catalogo e risponde in streaming. Conversazioni ed eventi vengono salvati su un database condiviso e analizzati da una **dashboard analytics interna**, sviluppata separatamente.

### be-shoppy

Una **piattaforma SaaS e-commerce multitenant**, in **Laravel 13, Next.js 16, TypeScript e MySQL**. L'architettura è **database-per-tenant**, con provisioning automatico dello store e connessioni registrate dinamicamente. API di amministrazione e API storefront sono separate, il pannello di gestione è in TypeScript e l'import dei prodotti da CSV rileva da solo il separatore. In pratica è tutto quello che ho imparato in otto anni di e-commerce, trasformato in un prodotto.

Nel lavoro di tutti i giorni uso strumenti come **Claude Code** e **Codex**: mi permettono di muovermi più velocemente sulle parti ripetitive e di dedicare più tempo all'architettura e alla qualità.

---

## Come lavoro

- **Ownership completa.** Seguo l'intero ciclo di vita del software: analisi, sviluppo, deploy, monitoraggio e manutenzione.
- **Gestione delle urgenze.** Quando un ordine o un servizio critico si blocca, intervengo subito; poi analizzo le cause per evitare che si ripeta.
- **Più fronti in parallelo.** Pianifico e coordino più progetti insieme senza abbassare la qualità.
- **Collaborazione.** Lavoro ogni giorno con fornitori e partner logistici, con un'attitudine positiva e la voglia di aiutare gli altri.

Tutto rigorosamente accompagnato da una tazza di **caffè** ☕ e dalla playlist giusta 🎧.

---

## Le tecnologie che uso oggi

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind, SSR/SSG, i18n, SEO tecnico
- **Backend:** PHP 8 (CodeIgniter 4, Laravel), Node.js, Express, API REST, multitenancy
- **Database:** MySQL, PostgreSQL, progettazione schema e migrazioni
- **Cloud & DevOps:** AWS, nginx, Vercel, Supabase, Docker, Git
- **AI:** OpenAI Responses API, tool calling, streaming, Claude Code, Codex

---

## Cosa viene dopo

Il filo conduttore della mia storia è sempre lo stesso: costruire software che incide direttamente sul business, dove pagamenti, fatturazione, magazzino e logistica devono funzionare senza errori. Il prossimo passo è portare questa esperienza su prodotti e team più grandi, continuando a imparare.

Se lavori su progetti simili o vuoi scambiare due parole, [scrivimi su LinkedIn](https://www.linkedin.com/in/cigognini-matteo).

import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import { LOCALES, type Locale } from '@/lib/i18n';
import type { Post, PostMeta } from '@/types';

/**
 * Cartella radice degli articoli in Markdown, organizzata in una sottocartella per lingua
 * (`posts/it`, `posts/en`).
 *
 * - **id**: nome del file senza estensione, identico in tutte le lingue; collega le traduzioni
 *   di uno stesso articolo.
 * - **slug**: campo del front-matter, specifico per lingua; costituisce il segmento finale della URL.
 */
const postsRoot = path.join(process.cwd(), 'posts');
/** Velocità media di lettura usata per stimare il tempo di lettura. */
const WORDS_PER_MINUTE = 250;

/**
 * Restituisce la cartella degli articoli di una lingua.
 *
 * @param lang - Lingua degli articoli.
 * @returns Il percorso `posts/<lang>`.
 */
function postsDirectory(lang: Locale): string {
  return path.join(postsRoot, lang);
}

/**
 * Elenca gli id di tutti gli articoli disponibili in una lingua.
 *
 * @param lang - Lingua degli articoli.
 * @returns I nomi dei file `.md` nella cartella `posts/<lang>/`, senza estensione
 * (vuoto se la cartella non esiste).
 */
function getPostIds(lang: Locale): string[] {
  const dir = postsDirectory(lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''));
}

/**
 * Legge un articolo dal disco e ne separa il front-matter dal corpo.
 * Gli URL assoluti delle immagini di `matteocigognini.it` vengono resi relativi,
 * così sono serviti da `/public` anche in locale.
 *
 * @param lang - Lingua dell'articolo.
 * @param id - Id dell'articolo (nome del file senza `.md`).
 * @returns `meta`: i metadati del front-matter; `content`: il corpo Markdown grezzo.
 * @throws Se il file `posts/<lang>/<id>.md` non esiste.
 */
function readPostFile(lang: Locale, id: string) {
  const fileContents = fs.readFileSync(path.join(postsDirectory(lang), `${id}.md`), 'utf8');
  const { data, content } = matter(fileContents);
  const meta = data as Omit<PostMeta, 'id'>;

  // In assenza di uno slug esplicito, la URL ricade sull'id
  meta.slug = meta.slug || id;

  // Rende relativi gli URL assoluti del sito, così le immagini sono servite da /public anche in sviluppo
  if (meta.image) meta.image = meta.image.replace(/^https?:\/\/(www\.)?matteocigognini\.it/, '');

  return { meta, content };
}

/**
 * Risolve un articolo a partire dallo slug della URL.
 *
 * @param lang - Lingua dell'articolo.
 * @param slug - Segmento finale della URL (`/<lang>/blog/post/<slug>`).
 * @returns I metadati dell'articolo, o `undefined` se nessun articolo della lingua usa quello slug.
 */
export function findPostBySlug(lang: Locale, slug: string): PostMeta | undefined {
  return getSortedPostsData(lang).find((post) => post.slug === slug);
}

/**
 * Risolve un articolo a partire dal suo id.
 *
 * @param lang - Lingua dell'articolo.
 * @param id - Id dell'articolo (nome del file senza `.md`).
 * @returns I metadati dell'articolo, o `undefined` se `posts/<lang>/<id>.md` non esiste.
 */
export function findPostById(lang: Locale, id: string): PostMeta | undefined {
  return getSortedPostsData(lang).find((post) => post.id === id);
}

/**
 * Restituisce lo slug di un articolo in ciascuna lingua in cui è disponibile.
 *
 * @param id - Id dell'articolo, condiviso tra le traduzioni.
 * @returns Ad esempio `{ it: 'la-mia-storia', en: 'my-story' }`; le lingue prive di traduzione sono omesse.
 */
export function getPostSlugs(id: string): Partial<Record<Locale, string>> {
  const slugs: Partial<Record<Locale, string>> = {};
  for (const lang of LOCALES) {
    const post = findPostById(lang, id);
    if (post) slugs[lang] = post.slug;
  }
  return slugs;
}

/**
 * Restituisce il percorso dell'articolo, privo di prefisso di lingua, in ciascuna lingua in cui è disponibile.
 * Il risultato è compatibile con `LocalizedPaths` di `lib/seo`.
 *
 * @param id - Id dell'articolo, condiviso tra le traduzioni.
 * @returns Ad esempio `{ it: '/blog/post/la-mia-storia', en: '/blog/post/my-story' }`.
 */
export function getPostPaths(id: string): Partial<Record<Locale, string>> {
  return Object.fromEntries(Object.entries(getPostSlugs(id)).map(([lang, slug]) => [lang, `/blog/post/${slug}`]));
}

/**
 * Restituisce i metadati di tutti gli articoli di una lingua, dal più recente al più vecchio.
 * Non elabora il Markdown: è pensata per liste e anteprime.
 *
 * @param lang - Lingua degli articoli.
 * @returns I metadati di ogni articolo, ordinati per `date` decrescente.
 * @throws Se due articoli della stessa lingua dichiarano lo stesso slug.
 */
export function getSortedPostsData(lang: Locale): PostMeta[] {
  const posts = getPostIds(lang)
    .map((id) => ({ id, ...readPostFile(lang, id).meta }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  // Slug duplicati produrrebbero URL in conflitto: l'errore interrompe la build
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`Slug duplicato in posts/${lang}: "${post.slug}"`);
    seen.add(post.slug);
  }
  return posts;
}

/**
 * Carica un articolo completo e ne converte il corpo in HTML.
 * Il Markdown passa per remark (con GFM: tabelle, liste di attività...) e rehype,
 * con evidenziazione della sintassi dei blocchi di codice.
 *
 * @param lang - Lingua dell'articolo.
 * @param id - Id dell'articolo (nome del file senza `.md`).
 * @returns I metadati, l'HTML del contenuto e il tempo di lettura stimato in minuti (minimo 1).
 * @throws Se il file `posts/<lang>/<id>.md` non esiste: verificarlo prima con {@link findPostById}.
 */
export async function getPostData(lang: Locale, id: string): Promise<Post> {
  const { meta, content } = readPostFile(lang, id);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);

  const words = content.replace(/[#*_`~>\-+\\|!\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;

  return {
    id,
    contentHtml: processed.toString(),
    readingTime: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    ...meta,
  };
}

import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import type { Locale } from '@/lib/i18n';
import type { Post, PostMeta } from '@/types';

/**
 * Cartella radice degli articoli in Markdown.
 * Ogni lingua ha la sua sottocartella (`posts/it`, `posts/en`); lo stesso articolo
 * tradotto usa lo stesso nome di file in ogni lingua, così l'URL resta uguale cambiando lingua.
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

  // Le immagini del sito stesso vengono servite da /public, così funzionano anche in locale
  if (meta.image) meta.image = meta.image.replace(/^https?:\/\/(www\.)?matteocigognini\.it/, '');

  return { meta, content };
}

/**
 * Verifica che esista un articolo con l'id indicato nella lingua indicata.
 *
 * @param lang - Lingua dell'articolo.
 * @param id - Id dell'articolo (lo slug della URL).
 * @returns `true` se esiste `posts/<lang>/<id>.md`.
 */
export function findPostByID(lang: Locale, id: string): boolean {
  return getPostIds(lang).includes(id);
}

/**
 * Restituisce i metadati di tutti gli articoli di una lingua, dal più recente al più vecchio.
 * Non elabora il Markdown: è pensata per liste e anteprime.
 *
 * @param lang - Lingua degli articoli.
 * @returns I metadati di ogni articolo, ordinati per `date` decrescente.
 */
export function getSortedPostsData(lang: Locale): PostMeta[] {
  return getPostIds(lang)
    .map((id) => ({ id, ...readPostFile(lang, id).meta }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Carica un articolo completo e ne converte il corpo in HTML.
 * Il Markdown passa per remark (con GFM: tabelle, liste di attività...) e rehype,
 * con evidenziazione della sintassi dei blocchi di codice.
 *
 * @param lang - Lingua dell'articolo.
 * @param id - Id dell'articolo (nome del file senza `.md`).
 * @returns I metadati, l'HTML del contenuto e il tempo di lettura stimato in minuti (minimo 1).
 * @throws Se il file `posts/<lang>/<id>.md` non esiste: verificarlo prima con {@link findPostByID}.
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

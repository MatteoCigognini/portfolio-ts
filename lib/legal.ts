import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { Locale } from '@/lib/i18n';
import { markdownToHtml } from '@/lib/markdown';

/**
 * Pagine legali (privacy, cookie...) scritte in Markdown in `content/legal/<lang>/<id>.md`.
 * Riusano la pipeline Markdown del blog ma non ne fanno parte: niente categorie, autore o elenco.
 */
const legalRoot = path.join(process.cwd(), 'content', 'legal');

/** Id delle pagine legali disponibili: nome del file, uguale in tutte le lingue. */
export type LegalPageId = 'privacy';

export type LegalPage = {
  title: string;
  description: string;
  /** Data di ultimo aggiornamento, `YYYY-MM-DD`. */
  updated: string;
  contentHtml: string;
};

/**
 * Carica una pagina legale e ne converte il corpo in HTML.
 *
 * @param lang - Lingua della pagina.
 * @param id - Id della pagina (nome del file senza `.md`).
 * @returns Front-matter e HTML del contenuto.
 * @throws Se `content/legal/<lang>/<id>.md` non esiste: l'errore interrompe la build.
 */
export async function getLegalPage(lang: Locale, id: LegalPageId): Promise<LegalPage> {
  const file = fs.readFileSync(path.join(legalRoot, lang, `${id}.md`), 'utf8');
  const { data, content } = matter(file);
  const meta = data as Omit<LegalPage, 'contentHtml'>;
  return { ...meta, contentHtml: await markdownToHtml(content) };
}

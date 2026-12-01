/**
 * Utility SEO condivise: costruzione degli URL assoluti e dei link alternativi per lingua.
 * Sitemap e metadati delle pagine derivano canonical e hreflang da queste funzioni,
 * così da esporre ai motori di ricerca segnali sempre coerenti.
 */
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/lib/i18n';

/** Origine pubblica del sito, priva di slash finale. */
export const SITE_URL = 'https://matteocigognini.it';

/**
 * Converte un percorso del sito in URL assoluto.
 *
 * @param path - Percorso con slash iniziale (es. `/it/blog`).
 * @returns L'URL assoluto (es. `https://matteocigognini.it/it/blog`).
 */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/**
 * Antepone il prefisso di lingua a un percorso.
 *
 * @param lang - Lingua di destinazione.
 * @param path - Percorso privo di prefisso di lingua (es. `/blog`); stringa vuota per la home.
 * @returns Il percorso localizzato (es. `/it/blog`).
 */
export function localizedPath(lang: Locale, path: string): string {
  return `/${lang}${path}`;
}

/**
 * Percorso di una pagina, privo di prefisso di lingua, nelle lingue in cui è disponibile.
 * - `string`: lo stesso percorso in tutte le lingue supportate (es. `'/blog'`).
 * - `Partial<Record<Locale, string>>`: percorso tradotto o disponibile solo in alcune lingue
 *   (es. gli articoli del blog); le lingue assenti vengono escluse.
 */
export type LocalizedPaths = string | Partial<Record<Locale, string>>;

/**
 * Normalizza un valore {@link LocalizedPaths} in coppie `[lingua, percorso]`, nell'ordine di {@link LOCALES}.
 *
 * @param paths - Percorso unico o mappa lingua → percorso.
 * @returns Le coppie relative alle sole lingue in cui la pagina è disponibile.
 */
function pathsByLocale(paths: LocalizedPaths): [Locale, string][] {
  return LOCALES.flatMap((locale): [Locale, string][] => {
    const path = typeof paths === 'string' ? paths : paths[locale];
    return path === undefined ? [] : [[locale, path]];
  });
}

/**
 * Costruisce la mappa hreflang → URL assoluto delle versioni linguistiche di una pagina.
 * `x-default` punta alla lingua predefinita o, se la pagina non vi è disponibile, alla prima lingua presente.
 *
 * @param paths - Percorso della pagina (vedi {@link LocalizedPaths}).
 * @returns Ad esempio `{ it: 'https://…/it/blog', en: 'https://…/en/blog', 'x-default': 'https://…/it/blog' }`.
 */
export function languageAlternates(paths: LocalizedPaths): Record<string, string> {
  const entries = pathsByLocale(paths);
  const languages: Record<string, string> = {};
  for (const [locale, path] of entries) languages[locale] = absoluteUrl(localizedPath(locale, path));

  const fallback = entries.find(([locale]) => locale === DEFAULT_LOCALE) ?? entries[0];
  if (fallback) languages['x-default'] = languages[fallback[0]];
  return languages;
}

/**
 * Costruisce il campo `alternates` dei metadati Next.js: URL canonico della pagina corrente
 * e link hreflang verso le traduzioni.
 *
 * @param lang - Lingua della pagina corrente; deve essere tra quelle presenti in `paths`.
 * @param paths - Percorso della pagina (vedi {@link LocalizedPaths}).
 * @returns Il valore da assegnare a `Metadata['alternates']`.
 */
export function pageAlternates(lang: Locale, paths: LocalizedPaths): Metadata['alternates'] {
  const languages = languageAlternates(paths);
  return { canonical: languages[lang], languages };
}

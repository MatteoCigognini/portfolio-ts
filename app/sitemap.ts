import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { getPostPaths, getSortedPostsData } from '@/lib/posts';
import { absoluteUrl, languageAlternates, localizedPath } from '@/lib/seo';

type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * Pagine statiche incluse nella sitemap, espresse come percorso privo del prefisso di lingua.
 * `changeFrequency` e `priority` sono indicazioni per i crawler, non vincoli.
 */
const STATIC_PAGES: { path: string; changeFrequency: SitemapEntry['changeFrequency']; priority: number }[] = [
  { path: '', changeFrequency: 'monthly', priority: 1 },
  { path: '/projects', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.2 },
];

/**
 * Genera la sitemap XML esposta su `/sitemap.xml` (metadata route di Next.js, prerenderizzata in build).
 *
 * Include ogni pagina statica e ogni articolo del blog in tutte le lingue in cui sono disponibili,
 * con le annotazioni `xhtml:link` hreflang verso le rispettive traduzioni e, per gli articoli,
 * l'immagine di copertina.
 *
 * `lastModified` viene valorizzato solo quando la data è deterministica (articoli e indice del blog):
 * Google ignora `lastmod` sui siti che lo riportano in modo inaccurato.
 *
 * @returns Le voci della sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const postsByLocale = new Map(LOCALES.map((lang) => [lang, getSortedPostsData(lang)] as const));

  /** Data di ultima modifica di un articolo: `updated` se definito, altrimenti la data di pubblicazione. */
  const lastModifiedOf = (post: { date: string; updated?: string }) => new Date(post.updated ?? post.date);

  const staticEntries = STATIC_PAGES.flatMap(({ path, changeFrequency, priority }) =>
    LOCALES.map((lang): SitemapEntry => {
      // L'indice del blog cambia quando viene pubblicato o aggiornato un articolo
      const latestPost = path === '/blog' ? postsByLocale.get(lang)?.[0] : undefined;
      return {
        url: absoluteUrl(localizedPath(lang, path)),
        lastModified: latestPost ? lastModifiedOf(latestPost) : undefined,
        changeFrequency,
        priority,
        alternates: { languages: languageAlternates(path) },
      };
    })
  );

  const postEntries = [...postsByLocale].flatMap(([lang, posts]) =>
    posts.map((post): SitemapEntry => {
      // Lo slug è specifico per lingua; le traduzioni sono risolte tramite l'id condiviso
      return {
        url: absoluteUrl(localizedPath(lang, `/blog/post/${post.slug}`)),
        lastModified: lastModifiedOf(post),
        changeFrequency: 'yearly',
        priority: 0.7,
        alternates: { languages: languageAlternates(getPostPaths(post.id)) },
        images: post.image ? [post.image.startsWith('/') ? absoluteUrl(post.image) : post.image] : undefined,
      };
    })
  );

  return [...staticEntries, ...postEntries];
}
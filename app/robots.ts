import type { MetadataRoute } from 'next';
import { absoluteUrl, SITE_URL } from '@/lib/seo';

/**
 * Genera il file `robots.txt` (metadata route di Next.js).
 * Autorizza la scansione dell'intero sito a tutti gli user agent e dichiara la posizione della sitemap.
 *
 * @returns La configurazione di `robots.txt`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  };
}

import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import 'highlight.js/styles/github-dark.css';
import Breakpoint from '@/app/components/Breakpoint/Breakpoint';
import Header from '@/app/components/Header/Header';
import MainContainer from '@/app/components/Containers/MainContainer';
import Footer from '@/app/components/Footer/Footer';
import Post from '@/app/components/Blog/Post/Post';
import { getPageContext } from '@/lib/getPageContext';
import { findPostById, findPostBySlug, getPostData, getPostPaths, getSortedPostsData } from '@/lib/posts';
import { isLocale, LOCALES, type Locale } from '@/lib/i18n';
import { pageAlternates } from '@/lib/seo';
import type { PostMeta } from '@/types';
import { AUTHORS } from '@/data/authors';
import { CATEGORIES } from '@/data/categories';

type PostPageProps = {
  params: Promise<{ lang: string; segmentName: string }>;
};

/**
 * Elenca gli articoli da prerenderizzare in build: per ciascuna lingua, gli articoli
 * presenti in `posts/<lang>`, identificati dal rispettivo slug localizzato.
 *
 * @returns Una combinazione `{ lang, segmentName }` per ogni articolo disponibile in ogni lingua.
 */
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getSortedPostsData(lang).map((post) => ({ lang, segmentName: post.slug })));
}

/**
 * Risolve l'articolo corrispondente allo slug della URL.
 *
 * Se lo slug non è quello canonico per la lingua ma identifica comunque un articolo disponibile
 * in essa (l'id del file, adottato come URL prima della localizzazione degli slug, oppure lo slug
 * di un'altra lingua), risponde con un redirect permanente (308) verso la URL canonica, preservando
 * i link esistenti e il posizionamento acquisito.
 *
 * @param lang - Lingua della pagina.
 * @param slug - Segmento `[segmentName]` della URL.
 * @returns I metadati dell'articolo.
 * @throws Interrompe il rendering con `permanentRedirect()` o `notFound()`.
 */
function resolvePost(lang: Locale, slug: string): PostMeta {
  const post = findPostBySlug(lang, slug);
  if (post) return post;

  const moved =
    findPostById(lang, slug) ??
    LOCALES.map((locale) => findPostBySlug(locale, slug))
      .map((other) => other && findPostById(lang, other.id))
      .find(Boolean);
  if (moved) permanentRedirect(`/${lang}/blog/post/${moved.slug}`);

  notFound();
}

/**
 * Genera i metadati SEO dell'articolo a partire dal front-matter: titolo, descrizione, keyword,
 * autore, URL canonico, hreflang verso le traduzioni e Open Graph di tipo `article`
 * (date di pubblicazione e modifica, immagine di copertina).
 *
 * @param params - Parametri di route con lingua e slug dell'articolo.
 * @returns I metadati dell'articolo.
 * @throws Interrompe il rendering con `notFound()` (pagina 404) se la lingua non è supportata
 * o l'articolo non esiste in quella lingua, oppure reindirizza (vedi {@link resolvePost}).
 */
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { lang, segmentName } = await params;
  if (!isLocale(lang)) notFound();

  const { id } = resolvePost(lang, segmentName);
  const post = await getPostData(lang, id);
  const author = AUTHORS.find((a) => a.nickname === post.author);

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    // hreflang limitati alle lingue in cui l'articolo è tradotto, ciascuna con il proprio slug
    alternates: pageAlternates(lang, getPostPaths(id)),
    authors: author ? [{ name: author.name }] : undefined,
    creator: 'Matteo Cigognini',
    publisher: author?.name,
    referrer: 'origin-when-cross-origin',
    formatDetection: { email: false, address: false, telephone: false },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { lang, dict } = await getPageContext(params);
  const { segmentName } = await params;

  const { id } = resolvePost(lang, segmentName);
  const post = await getPostData(lang, id);
  const category = CATEGORIES.find((c) => c.slug === post.category);

  // Il selettore di lingua punta alla traduzione dell'articolo o, se assente, all'indice del blog
  const translations = getPostPaths(id);
  const alternatePaths = Object.fromEntries(
    LOCALES.map((locale) => [locale, translations[locale] ?? '/blog'])
  ) as Record<Locale, string>;

  return (
    <>
      <Header
        lang={lang}
        nav={dict.nav}
        contactLabel={dict.contactMe}
        activeLink="blog"
        alternatePaths={alternatePaths}
      />
      <MainContainer>
        <Breakpoint>
          <Post
            lang={lang}
            post={post}
            category={category}
            labels={{ back: dict.blog.back, readingTime: dict.blog.readingTime }}
          />
        </Breakpoint>
      </MainContainer>
      <Footer lang={lang} dict={dict} />
    </>
  );
}

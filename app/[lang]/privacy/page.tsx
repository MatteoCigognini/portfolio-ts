import type { Metadata } from 'next';
import Breakpoint from '@/app/components/Breakpoint/Breakpoint';
import Header from '@/app/components/Header/Header';
import MainContainer from '@/app/components/Containers/MainContainer';
import Footer from '@/app/components/Footer/Footer';
import LegalPage from '@/app/components/LegalPage/LegalPage';
import { getPageContext } from '@/lib/getPageContext';
import { getLegalPage } from '@/lib/legal';
import type { LangParams } from '@/lib/i18n';
import { pageAlternates } from '@/lib/seo';

/**
 * Metadati della privacy e cookie policy, presi dal front-matter di `content/legal/<lang>/privacy.md`.
 *
 * @param params - Parametri di route con la lingua.
 * @returns Titolo, descrizione, canonical e hreflang della pagina.
 */
export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const { lang } = await getPageContext(params);
  const page = await getLegalPage(lang, 'privacy');
  return { title: page.title, description: page.description, alternates: pageAlternates(lang, '/privacy') };
}

export default async function PrivacyPage({ params }: { params: LangParams }) {
  const { lang, dict } = await getPageContext(params);
  const page = await getLegalPage(lang, 'privacy');

  return (
    <>
      <Header lang={lang} nav={dict.nav} contactLabel={dict.contactMe} />
      <MainContainer>
        <Breakpoint>
          <LegalPage lang={lang} page={page} updatedLabel={dict.legal.updated} />
        </Breakpoint>
      </MainContainer>
      <Footer lang={lang} dict={dict} />
    </>
  );
}

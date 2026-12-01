import type { Locale } from '@/lib/i18n';
import type { LegalPage as LegalPageType } from '@/lib/legal';
import { formatDate } from '@/utils/dateUtils';
import prose from '../Prose/Prose.module.css';
import styles from './LegalPage.module.css';

type LegalPageProps = {
  lang: Locale;
  page: LegalPageType;
  updatedLabel: string;
};

export default function LegalPage({ lang, page, updatedLabel }: LegalPageProps) {
  return (
    <article className={styles.page}>
      <p className={`${styles.updated} mono`}>
        {updatedLabel} {formatDate(page.updated, lang)}
      </p>
      <div className={prose.body} dangerouslySetInnerHTML={{ __html: page.contentHtml }} />
    </article>
  );
}

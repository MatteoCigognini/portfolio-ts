'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { CONSENT_STORAGE_KEY, GA_ID, OPEN_CONSENT_EVENT, type Consent } from '@/lib/analytics';
import type { Dictionary } from '@/app/[lang]/dictionaries';
import styles from './Analytics.module.css';

type AnalyticsProps = {
  dict: Dictionary['cookies'];
  /** Percorso della privacy e cookie policy, linkata dal banner. */
  policyHref: string;
};

/**
 * Google Analytics 4 con consenso preventivo (GDPR).
 * Lo script di GA viene caricato solo dopo che l'utente ha accettato: prima di allora
 * nessun cookie né richiesta verso Google. La scelta resta in localStorage e si può
 * cambiare dal link "Preferenze cookie" nel footer.
 */
export default function Analytics({ dict, policyHref }: AnalyticsProps) {
  // null = non ancora letto da localStorage (evita il flash del banner in SSR)
  const [consent, setConsent] = useState<Consent | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'granted' || stored === 'denied') {
      setConsent(stored);
    } else {
      setBannerOpen(true);
    }

    const open = () => setBannerOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  if (!GA_ID) return null;

  const choose = (value: Consent) => {
    const wasGranted = consent === 'granted';
    localStorage.setItem(CONSENT_STORAGE_KEY, value);
    setConsent(value);
    setBannerOpen(false);
    // Revoca: GA è già caricato in pagina, quindi si ricarica per scaricarlo davvero
    if (wasGranted && value === 'denied') window.location.reload();
  };

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {bannerOpen && (
        <div className={styles.banner} role="dialog" aria-live="polite" aria-label={dict.title}>
          <p className={styles.text}>
            <strong>{dict.title}</strong> {dict.description}{' '}
            <Link href={policyHref} className={styles.link}>
              {dict.policy}
            </Link>
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.secondary} onClick={() => choose('denied')}>
              {dict.reject}
            </button>
            <button type="button" className={styles.primary} onClick={() => choose('granted')}>
              {dict.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

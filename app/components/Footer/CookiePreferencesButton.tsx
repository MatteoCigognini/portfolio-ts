'use client';

import { GA_ID, OPEN_CONSENT_EVENT } from '@/lib/analytics';
import styles from './Footer.module.css';

/** Riapre il banner del consenso cookie (vedi `Analytics`). */
export default function CookiePreferencesButton({ label }: { label: string }) {
  if (!GA_ID) return null;

  return (
    <button
      type="button"
      className={styles.cookiePrefs}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      {label}
    </button>
  );
}

/**
 * ID di misurazione di Google Analytics 4 (es. `G-XXXXXXXXXX`).
 * Se non è impostato, GA non viene caricato e il banner dei cookie non compare.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Chiave di localStorage in cui viene salvata la scelta dell'utente. */
export const CONSENT_STORAGE_KEY = 'cookie-consent';

/** Evento globale che riapre il banner (usato dal link "Preferenze cookie" nel footer). */
export const OPEN_CONSENT_EVENT = 'cookie-consent:open';

export type Consent = 'granted' | 'denied';

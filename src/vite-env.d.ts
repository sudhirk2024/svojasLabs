/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Canonical origin for metadata and structured data, e.g. https://nodalixacademy.in */
  readonly VITE_SITE_URL?: string;
  /** plausible | umami | ga4 */
  readonly VITE_ANALYTICS_PROVIDER?: 'plausible' | 'umami' | 'ga4';
  /** Plausible domain or Umami website id. */
  readonly VITE_ANALYTICS_SITE_ID?: string;
  /** GA4 measurement id (G-XXXXXXX). */
  readonly VITE_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

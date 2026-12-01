/**
 * Analytics service — the single seam for outbound telemetry.
 *
 * Providers are selected at build time by env vars (see `.env.example`):
 *   VITE_ANALYTICS_PROVIDER = plausible | umami | ga4
 *   VITE_ANALYTICS_SITE_ID  = domain (Plausible) or website id (Umami)
 *   VITE_GA_MEASUREMENT_ID  = G-XXXXXXX (GA4)
 *
 * With no provider configured, nothing is injected and no request leaves the
 * page — the default build stays third-party-free. Events fired before the
 * provider script finishes loading are queued and replayed, so early clicks on
 * the hero CTA are not lost on a cold cache.
 */

type EventProps = Record<string, string | number | boolean | undefined>;

export type AnalyticsProvider = 'plausible' | 'umami' | 'ga4';

declare global {
  interface Window {
    plausible?: ((event: string, options?: { props?: EventProps }) => void) & { q?: unknown[] };
    umami?: { track: (event?: string, data?: Record<string, unknown>) => void };
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const provider = (import.meta.env.VITE_ANALYTICS_PROVIDER ?? '') as AnalyticsProvider | '';
const siteId = import.meta.env.VITE_ANALYTICS_SITE_ID ?? '';
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID ?? '';

const configured =
  provider === 'ga4'
    ? Boolean(measurementId)
    : (provider === 'plausible' || provider === 'umami') && Boolean(siteId);

/** Analytics only runs in production builds with a complete configuration. */
const enabled = import.meta.env.PROD && configured;

const queue: Array<() => void> = [];
let ready = false;
let started = false;

function loadScript(src: string, attributes: Record<string, string>, onLoad: () => void): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  Object.entries(attributes).forEach(([key, value]) => script.setAttribute(key, value));
  script.addEventListener('load', onLoad, { once: true });
  document.head.appendChild(script);
}

function flushQueue(): void {
  ready = true;
  queue.splice(0).forEach((send) => send());
}

function sendEvent(name: string, props: EventProps): void {
  if (provider === 'plausible') {
    window.plausible?.(name, { props });
  } else if (provider === 'umami') {
    window.umami?.track(name, props);
  } else if (provider === 'ga4') {
    window.gtag?.('event', name, props);
  }
}

function sendPageView(): void {
  if (provider === 'plausible') {
    window.plausible?.('pageview');
  } else if (provider === 'umami') {
    // No arguments: the tracker records the current location.
    window.umami?.track();
  } else if (provider === 'ga4') {
    window.gtag?.('event', 'page_view', {
      page_path: `${window.location.pathname}${window.location.search}`,
      page_title: document.title,
    });
  }
}

/** Injects the provider script once. Safe to call on every boot. */
export function initAnalytics(): void {
  if (!enabled || started || typeof document === 'undefined') return;
  started = true;

  if (provider === 'plausible') {
    // Official queue-stub shape, so events fired during load are retained.
    if (!window.plausible) {
      const stub = ((...args: unknown[]) => {
        stub.q = stub.q ?? [];
        stub.q.push(args);
      }) as NonNullable<Window['plausible']>;
      stub.q = [];
      window.plausible = stub;
    }
    loadScript('https://plausible.io/js/script.js', { 'data-domain': siteId }, flushQueue);
    return;
  }

  if (provider === 'umami') {
    loadScript(
      'https://cloud.umami.is/script.js',
      { 'data-website-id': siteId },
      flushQueue
    );
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${measurementId}`, {}, () => {
    window.gtag?.('js', new Date());
    window.gtag?.('config', measurementId, { send_page_view: true });
    flushQueue();
  });
}

/** Records a named conversion event. No-ops when analytics is unconfigured. */
export function trackEvent(name: string, props: EventProps = {}): void {
  if (!enabled) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug('[analytics:disabled]', name, props);
    }
    return;
  }

  if (ready) {
    sendEvent(name, props);
  } else {
    queue.push(() => sendEvent(name, props));
  }
}

/**
 * Records a client-side route change. The provider script already tracks the
 * initial load, so callers should only call this for subsequent navigations.
 */
export function trackPageView(): void {
  if (!enabled) return;
  if (ready) {
    sendPageView();
  } else {
    queue.push(sendPageView);
  }
}

import { useEffect } from 'react';
import { BRAND } from '@/data/site';

/**
 * SEO service — per-route document head management.
 *
 * A static host cannot vary <head> per route, so each page declares its own
 * title, description, canonical URL and JSON-LD. This keeps the site indexable
 * without pulling in a full metadata framework.
 */

/**
 * Canonical origin, overridable per environment via VITE_SITE_URL.
 *
 * CI passes the variable even when it is unset, which surfaces as an empty
 * string rather than undefined — `??` would not catch that and every canonical
 * URL would lose its origin, so fall back on any falsy value.
 */
const configuredSiteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '');
export const SITE_URL = configuredSiteUrl || 'https://nodalix-academy-web.pages.dev';
export const SITE_NAME = BRAND.name;

interface SeoOptions {
  title: string;
  description: string;
  /** In-site path, e.g. `/courses`. Defaults to the current location. */
  path?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function useSeo({ title, description, path, type = 'website', jsonLd }: SeoOptions): void {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const canonicalPath = path ?? window.location.pathname;
    upsertCanonical(`${SITE_URL}${canonicalPath}`);

    let script: HTMLScriptElement | null = null;
    if (jsonLdString) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.pageSchema = 'true';
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }

    return () => {
      script?.remove();
    };
  }, [title, description, path, type, jsonLdString]);
}

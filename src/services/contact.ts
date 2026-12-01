/**
 * ============================================================================
 * CONTACT SERVICE — single source of truth for every outbound channel
 * ============================================================================
 * Imported by every CTA, so a phone number or booking link changes in one place.
 *
 * TODO(content): replace the placeholder phone/WhatsApp values below before
 * launch. `isPlaceholder()` is used by the contact section to label them in the
 * UI rather than silently rendering a dead link.
 */

import { BRAND } from '@/data/site';

export interface ContactConfig {
  brandName: string;
  instructorName: string;
  city: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  location: string;
  schedule: string;
  lumaMasterclassUrl: string;
  calBookingUrl: string;
  linkedinUrl: string;
  /**
   * Readiness flags. Both URLs returned 404 on 2026-11-30, so the CTAs that
   * point at them are hidden until the pages exist. Flip to `true` only after
   * verifying the URL responds 200 — no code change is needed elsewhere.
   */
  lumaMasterclassReady: boolean;
  calBookingReady: boolean;
}

export const CONTACT_CONFIG: ContactConfig = {
  brandName: BRAND.name,
  instructorName: 'Sudhir',
  city: 'Pune',
  phoneDisplay: '+91 98XXX XXXXX',
  whatsappNumber: '9198XXXXXXXX',
  email: 'admissions@nodalixacademy.in',
  location: 'Viman Nagar, Pune (10 mins from EON IT Park Kharadi & Weikfield IT Park)',
  schedule: 'Weekends only (Sat & Sun) — in-person & live online',
  lumaMasterclassUrl: 'https://lu.ma/nodalix-academy',
  calBookingUrl: 'https://cal.com/nodalix-academy/15min',
  linkedinUrl: 'https://linkedin.com/in/nodalix-academy',
  lumaMasterclassReady: false,
  calBookingReady: false,
};

/** True when a configured value is still a placeholder such as `98XXX`. */
export function isPlaceholder(value: string): boolean {
  return /x{2,}/i.test(value);
}

/** Builds an encoded WhatsApp deep link. Never throws on malformed input. */
export function buildWhatsAppUrl(message: string): string {
  const number = CONTACT_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** `tel:` link, or `null` while the number is still a placeholder. */
export function buildTelUrl(): string | null {
  if (isPlaceholder(CONTACT_CONFIG.phoneDisplay)) return null;
  return `tel:${CONTACT_CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`;
}

/** `mailto:` link with an optional pre-filled subject. */
export function buildMailtoUrl(subject?: string): string {
  const base = `mailto:${CONTACT_CONFIG.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

/** Standard opening line used by the floating CTA and header button. */
export function generalEnquiryMessage(): string {
  return `Hi ${CONTACT_CONFIG.instructorName}, I'd like to enquire about the Applied Enterprise AI Engineering weekend programme at ${CONTACT_CONFIG.brandName}.`;
}

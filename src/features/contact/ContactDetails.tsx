import { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  CONTACT_CONFIG,
  generalEnquiryMessage,
  isPlaceholder,
} from '@/services/contact';
import { trackEvent } from '@/services/analytics';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';

export function ContactDetails() {
  const [copied, setCopied] = useState(false);
  const telUrl = buildTelUrl();
  const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage());
  const phoneIsPlaceholder = isPlaceholder(CONTACT_CONFIG.phoneDisplay);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      trackEvent('email_copy', { placement: 'contact' });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API is unavailable in some embedded/insecure contexts.
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white shadow-xl lg:col-span-5">
      <div>
        <h3 className="text-xl font-bold text-white">Direct contact details</h3>
        <p className="mt-1.5 text-sm text-slate-400">
          Fastest response on WhatsApp between 9:00 AM and 9:00 PM IST.
        </p>

        <div className="mt-7 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                WhatsApp &amp; direct phone
              </div>
              {telUrl ? (
                <a
                  href={telUrl}
                  onClick={() => trackEvent('phone_click', { placement: 'contact_details' })}
                  className="mt-0.5 block text-base font-semibold text-white hover:text-emerald-300"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              ) : (
                <span className="mt-0.5 block text-base font-semibold text-slate-200">
                  {CONTACT_CONFIG.phoneDisplay}
                </span>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'contact_details' })}
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline"
              >
                Open WhatsApp chat
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Direct email
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <a
                  href={buildMailtoUrl()}
                  onClick={() => trackEvent('email_click', { placement: 'contact_details' })}
                  className="truncate text-base font-semibold text-white hover:text-indigo-300"
                >
                  {CONTACT_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400 hover:text-white"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Pune campus location
              </div>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-200">
                {CONTACT_CONFIG.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Cohort schedule
              </div>
              <p className="mt-0.5 text-sm text-slate-200">{CONTACT_CONFIG.schedule}</p>
            </div>
          </div>
        </div>

        {phoneIsPlaceholder && (
          <ProvisionalNote tone="dark" className="mt-5">
            The phone/WhatsApp number is still a placeholder, so call links are disabled until it is
            replaced in the contact service.
          </ProvisionalNote>
        )}
      </div>

      <div className="mt-8 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Calendar className="h-4 w-4 text-indigo-300" aria-hidden="true" />
          Prefer a 15-minute 1-on-1 career-fit call?
        </div>
        <p className="mt-1 text-xs text-slate-300">
          Discuss your current stack, architectural goals and whether this cohort fits your
          seniority level.
        </p>
        {CONTACT_CONFIG.calBookingReady ? (
          <ButtonLink
            href={CONTACT_CONFIG.calBookingUrl}
            variant="primary"
            size="md"
            fullWidth
            className="mt-3"
            onClick={() => trackEvent('cal_booking_click', { placement: 'contact' })}
          >
            Book a slot on Cal.com
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        ) : (
          <>
            <ButtonLink
              href={whatsappUrl}
              variant="primary"
              size="md"
              fullWidth
              className="mt-3"
              onClick={() => trackEvent('whatsapp_click', { placement: 'cal_fallback' })}
            >
              Request a fit call on WhatsApp
            </ButtonLink>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              The Cal.com booking page is not live yet, so this opens WhatsApp instead.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

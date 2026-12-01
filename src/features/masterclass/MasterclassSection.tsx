import { Calendar, CheckCircle2, ExternalLink, Laptop, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Badge } from '@/components/ui/Badge';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { trackEvent } from '@/services/analytics';

const AUDIENCE = [
  {
    lead: '3+ years experience',
    body: ' in Python, Java, C#, Node.js, full-stack, cloud or data engineering.',
  },
  {
    lead: 'Senior ICs, tech leads and architects',
    body: ' who want production architecture depth, not introductory Python syntax.',
  },
  {
    lead: 'Engineers tired of toy prompt demos',
    body: ' who need security, latency and evaluation rigor.',
  },
];

export function MasterclassSection() {
  return (
    <Section id="masterclass" tone="dark" divided labelledBy="masterclass-heading">
      <div className="overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 p-6 shadow-2xl sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Badge tone="on-dark" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300" dot>
              Free live weekend session • 90 minutes
            </Badge>

            <h2
              id="masterclass-heading"
              className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Building a multi-tenant RAG service with FastAPI & PostgreSQL RLS in 90 minutes
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Experience the teaching rigor before committing a rupee. Watch a live, end-to-end
              architecture walkthrough — no slide fluff, pure production code, database isolation
              policies and open Q&amp;A.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-200">
              <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2">
                <Calendar className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Upcoming weekend (Sat / Sun)</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2">
                <Laptop className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Live online + GitHub repo included</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {CONTACT_CONFIG.lumaMasterclassReady && (
                <ButtonLink
                  href={CONTACT_CONFIG.lumaMasterclassUrl}
                  variant="primary"
                  size="lg"
                  onClick={() => trackEvent('masterclass_register', { placement: 'masterclass' })}
                >
                  Register free on Luma
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              )}
              <ButtonLink
                href={buildWhatsAppUrl(
                  `Hi ${CONTACT_CONFIG.instructorName}, please notify me on WhatsApp for the upcoming free 90-minute architecture masterclass (FastAPI + PostgreSQL RLS).`
                )}
                variant={CONTACT_CONFIG.lumaMasterclassReady ? 'on-dark-outline' : 'primary'}
                size="lg"
                onClick={() => trackEvent('masterclass_notify', { placement: 'masterclass' })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get notified on WhatsApp
              </ButtonLink>
            </div>

            <ProvisionalNote tone="dark" className="mt-4 max-w-xl">
              The Luma registration page is not live yet, so that button is hidden. WhatsApp
              notifications are open in the meantime.
            </ProvisionalNote>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Strict audience filter — who this is for
              </h3>
              <ul className="mt-4 space-y-3.5">
                {AUDIENCE.map((item) => (
                  <li key={item.lead} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-white">{item.lead}</strong>
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs text-slate-400">
                <strong className="text-slate-200">Not a fit for:</strong> freshers looking for basic
                coding tutorials or mass placement-agency guarantees.
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

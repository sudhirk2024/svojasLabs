import { CalendarDays, MapPin, MessageCircle } from 'lucide-react';
import { COHORTS, type Cohort } from '@/data/cohorts';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { Badge } from '@/components/ui/Badge';
import { trackEvent } from '@/services/analytics';

const STATUS_TONE = {
  Confirmed: 'emerald',
  Provisional: 'amber',
  Waitlist: 'slate',
} as const;

function CohortCard({ cohort }: { cohort: Cohort }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm animate-card-in animate-card-in-delay-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {cohort.mode} • {cohort.location}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">{cohort.label}</h3>
        </div>
        <Badge tone={STATUS_TONE[cohort.status]} size="sm">
          {cohort.status}
        </Badge>
      </div>

      <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
        <div className="flex items-center gap-2.5 text-slate-700">
          <CalendarDays className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <dt className="sr-only">Starts on</dt>
          <dd className="font-medium">Starts {cohort.startsOn}</dd>
        </div>
        <div className="flex items-center gap-2.5 text-slate-700">
          <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <dt className="sr-only">Format</dt>
          <dd>{cohort.duration}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">{cohort.note}</p>

      <div className="flex-1" />

      <a
        href={buildWhatsAppUrl(
          `Hi there, I'd like details about the ${cohort.label} (${cohort.mode}, ${cohort.startsOn}) at ${CONTACT_CONFIG.brandName}.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('cohort_enquiry', { cohort: cohort.id })}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-400 hover:text-emerald-700"
      >
        <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
        Ask about this cohort
      </a>
    </article>
  );
}

export function CohortSection() {
  return (
    <Section id="cohorts" tone="light" labelledBy="cohorts-heading">
      <SectionHeading
        id="cohorts-heading"
        eyebrow="Cohort calendar"
        eyebrowIcon={<CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Upcoming weekend cohorts"
        description="Small cohorts, fixed start dates, weekend sessions only. Choose the Pune in-person track or the live online track — the curriculum and reviews are identical."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {COHORTS.map((cohort) => (
          <CohortCard key={cohort.id} cohort={cohort} />
        ))}
      </div>

      <ProvisionalNote className="mt-6">
        Cohort dates are provisional and will be confirmed on the booking calendar. Seats are not
        held without a confirmed registration.
      </ProvisionalNote>
    </Section>
  );
}

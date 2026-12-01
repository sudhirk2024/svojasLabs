import { BadgeCheck, Linkedin, Terminal } from 'lucide-react';
import { INSTRUCTOR } from '@/data/instructor';
import { CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function InstructorSection() {
  return (
    <Section tone="muted" divided labelledBy="instructor-heading">
      <SectionHeading
        id="instructor-heading"
        eyebrow="Who teaches"
        eyebrowIcon={<BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />}
        title="A practitioner, not a career trainer"
        description="The programme is taught by someone who still builds and operates the systems on the curriculum — not by instructors working from a slide deck."
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white shadow-xl lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-xl font-bold text-white">
              <Terminal className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{INSTRUCTOR.name}</h3>
              <p className="text-xs text-slate-400">{INSTRUCTOR.role}</p>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
            {INSTRUCTOR.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-emerald-300"
              >
                {area}
              </li>
            ))}
          </ul>

          <dl className="mt-7 divide-y divide-slate-800 border-y border-slate-800">
            {INSTRUCTOR.proofPoints.map((point) => (
              <div
                key={point.label}
                className="flex items-center justify-between gap-3 py-3"
              >
                <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                  {point.label}
                </dt>
                <dd className="flex shrink-0 items-center gap-1.5 text-base font-bold text-white">
                  {point.value}
                  {point.isPlaceholder && (
                    <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1 py-0.5 font-mono text-[9px] font-semibold uppercase text-amber-300">
                      TBC
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <ButtonLink
            href={CONTACT_CONFIG.linkedinUrl}
            variant="on-dark-outline"
            size="md"
            fullWidth
            className="mt-6"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            View profile on LinkedIn
          </ButtonLink>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            {INSTRUCTOR.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Live weekend sessions — no pre-recorded substitute',
              'Line-by-line reviews of your capstone code',
              'Direct WhatsApp access during the programme',
              'Real repositories you keep after each tier',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge tone="slate" size="sm">
              Teaching format
            </Badge>
            <span className="text-xs text-slate-600">
              Live architecture labs, code review clinics and capstone defence.
            </span>
          </div>

          <ProvisionalNote className="mt-5">
            Placeholder: the bio, proof points and cohort-size cap shown here still need to be
            replaced with verified details.
          </ProvisionalNote>
        </div>
      </div>
    </Section>
  );
}

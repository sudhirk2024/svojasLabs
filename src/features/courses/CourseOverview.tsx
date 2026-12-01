import { ArrowLeft, CalendarDays, CheckCircle2, Clock, Layers, MessageCircle, Signal } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '@/data/courses';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';

interface CourseOverviewProps {
  course: Course;
}

export function CourseOverview({ course }: CourseOverviewProps) {
  const planned = course.status === 'planned';

  return (
    <header className="relative overflow-hidden bg-slate-950 pb-16 pt-10 text-white sm:pb-20 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-backdrop opacity-15" />
      <Container className="relative">
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All courses
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge tone="on-dark">{course.kind}</Badge>
          <Badge
            tone="on-dark"
            className={
              planned
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
            }
          >
            {planned ? 'Planned — not yet scheduled' : 'Open for enrolment'}
          </Badge>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <h1 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {course.summary}
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <dt className="sr-only">Duration</dt>
                <dd>{course.duration}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <dt className="sr-only">Mode</dt>
                <dd>{course.mode}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Signal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <dt className="sr-only">Level</dt>
                <dd>{course.level}</dd>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <dt className="sr-only">Price</dt>
                <dd>{course.priceLabel}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={buildWhatsAppUrl(
                  `Hi ${CONTACT_CONFIG.instructorName}, I'd like details about ${course.title} at ${CONTACT_CONFIG.brandName}.`
                )}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {planned ? 'Register interest' : 'Enquire on WhatsApp'}
              </ButtonLink>
              <ButtonLink to="/#cohorts" variant="on-dark-outline" size="lg">
                See cohort dates
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                What you walk away with
              </h2>
              <ul className="mt-4 space-y-3">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}

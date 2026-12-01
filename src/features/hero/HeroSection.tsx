import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { PROGRAM_HIGHLIGHTS, TECH_STACK } from '@/data/program';
import { BRAND } from '@/data/site';
import { COHORTS } from '@/data/cohorts';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

export function HeroSection() {
  const nextCohort = COHORTS[0];

  return (
    <section className="relative overflow-hidden bg-slate-950 pb-20 pt-14 text-white sm:pb-24 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-backdrop opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge
            tone="on-dark"
            className="mb-6 animate-rise gap-2 px-4 py-1.5 text-xs normal-case tracking-normal sm:text-sm"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">Weekend in-person: Viman Nagar, Pune</span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">
              •
            </span>
            <span className="hidden whitespace-nowrap sm:inline">Live online: pan-India</span>
          </Badge>

          <h1
            className="animate-rise text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
            style={{ animationDelay: '80ms' }}
          >
            From data foundations to{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
              production AI
            </span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl animate-rise text-balance text-sm font-medium text-slate-200 sm:text-base"
            style={{ animationDelay: '160ms' }}
          >
            {BRAND.positioning}.
          </p>

          <p
            className="mx-auto mt-4 max-w-2xl animate-rise text-base leading-relaxed text-slate-300 sm:text-lg"
            style={{ animationDelay: '220ms' }}
          >
            Skip beginner Python syntax and hollow placement gimmicks. Master production{' '}
            <span className="font-mono text-indigo-300">FastAPI</span>,{' '}
            <span className="font-mono text-indigo-300">Pydantic v2</span>,{' '}
            <span className="font-mono text-emerald-300">PostgreSQL RLS</span>,{' '}
            <span className="font-mono text-emerald-300">hybrid RAG</span>,{' '}
            <span className="font-mono text-indigo-300">SLMs</span> and{' '}
            <span className="font-mono text-indigo-300">LangGraph</span> agent systems over six
            intensive, practitioner-led months.
          </p>

          <div
            className="mt-9 flex animate-rise flex-col items-center justify-center gap-3.5 sm:flex-row"
            style={{ animationDelay: '300ms' }}
          >
            <ButtonLink to="/#masterclass" variant="primary" size="lg" className="w-full sm:w-auto">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Reserve the free 90-minute masterclass
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Build a WhatsApp enquiry
            </ButtonLink>
          </div>

          <p
            className="mt-4 animate-rise font-mono text-xs text-slate-400"
            style={{ animationDelay: '360ms' }}
          >
            {nextCohort.mode} cohort starts {nextCohort.startsOn} —{' '}
            <a
              href="/#cohorts"
              className="text-emerald-300 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200"
            >
              view schedule
            </a>
          </p>

          <div
            className="mt-10 grid animate-rise grid-cols-1 gap-4 border-y border-slate-800/80 py-5 text-left sm:grid-cols-3 sm:gap-3"
            style={{ animationDelay: '420ms' }}
          >
            {PROGRAM_HIGHLIGHTS.map(({ icon: Icon, label, strong, accent }) => (
              <div key={strong} className="flex items-center gap-3 sm:justify-start">
                <Icon
                  className={cn(
                    'h-5 w-5 shrink-0',
                    accent === 'indigo' ? 'text-indigo-400' : 'text-emerald-400'
                  )}
                  aria-hidden="true"
                />
                <span className="text-left">
                  <strong className="block text-sm font-semibold text-white">{strong}</strong>
                  <span className="block text-xs text-slate-400">{label}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 animate-rise" style={{ animationDelay: '480ms' }}>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              Production stack you will ship
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {TECH_STACK.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 shadow-sm transition-colors hover:border-indigo-500/50 hover:text-indigo-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

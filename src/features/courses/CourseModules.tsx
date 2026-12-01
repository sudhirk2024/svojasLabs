import { CheckCircle2 } from 'lucide-react';
import { CURRICULUM_TIERS } from '@/data/program';

interface CourseModulesProps {
  tierIds?: string[];
}

export function CourseModules({ tierIds }: CourseModulesProps) {
  const tiers = tierIds
    ? CURRICULUM_TIERS.filter((tier) => tierIds.includes(tier.id))
    : CURRICULUM_TIERS;

  return (
    <div className="space-y-8">
      {tiers.map((tier) => (
        <section key={tier.id} aria-labelledby={`${tier.id}-heading`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-indigo-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
              {tier.tierLabel}
            </span>
            <span className="font-mono text-xs font-medium text-slate-500">{tier.months}</span>
          </div>
          <h3 id={`${tier.id}-heading`} className="mt-2 text-xl font-bold text-slate-900">
            {tier.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{tier.tagline}</p>

          <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-950">
            <strong className="font-semibold text-emerald-800">Milestone: </strong>
            {tier.outcome}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {tier.modules.map((module, index) => (
              <div
                key={module.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-slate-400">
                  MODULE {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-1.5 text-sm font-bold text-slate-900">{module.title}</h4>
                <ul className="mt-3 space-y-2">
                  {module.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

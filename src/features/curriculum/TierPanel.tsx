import { CheckCircle2 } from 'lucide-react';
import type { CurriculumTier } from '@/data/program';

interface TierPanelProps {
  tier: CurriculumTier;
}

export function TierPanel({ tier }: TierPanelProps) {
  return (
    <div
      role="tabpanel"
      id={`tier-panel-${tier.id}`}
      aria-labelledby={`tier-tab-${tier.id}`}
      className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <span>{tier.tierLabel}</span>
            <span aria-hidden="true">•</span>
            <span>{tier.months}</span>
          </div>
          <h3 className="mt-1 text-2xl font-bold text-slate-900">{tier.title}</h3>
        </div>
        <div className="max-w-md rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-950">
          <strong className="font-semibold text-emerald-800">Milestone deliverable: </strong>
          {tier.outcome}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tier.modules.map((module, index) => (
          <div key={module.title} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5">
            <span className="font-mono text-xs font-bold text-slate-400">
              MODULE {String(index + 1).padStart(2, '0')}
            </span>
            <h4 className="mt-1.5 text-base font-bold text-slate-900">{module.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {module.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

import { CURRICULUM_TIERS } from '@/data/program';
import { cn } from '@/lib/cn';

interface TierTabsProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function TierTabs({ activeId, onSelect }: TierTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Curriculum tiers"
      className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3"
    >
      {CURRICULUM_TIERS.map((tier) => {
        const active = tier.id === activeId;
        return (
          <button
            key={tier.id}
            type="button"
            role="tab"
            id={`tier-tab-${tier.id}`}
            aria-selected={active}
            aria-controls={`tier-panel-${tier.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(tier.id)}
            className={cn(
              'flex flex-col rounded-xl border p-5 text-left transition-all',
              active
                ? 'border-indigo-600 bg-white shadow-lg ring-2 ring-indigo-500/20'
                : 'border-slate-200 bg-slate-100/70 hover:border-slate-300 hover:bg-white'
            )}
          >
            <span className="flex items-center justify-between">
              <span
                className={cn(
                  'rounded px-2 py-0.5 font-mono text-xs font-bold',
                  active ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                )}
              >
                {tier.tierLabel}
              </span>
              <span className="font-mono text-xs font-medium text-slate-500">{tier.months}</span>
            </span>
            <span className="mt-3 text-lg font-bold text-slate-900">{tier.title}</span>
            <span className="mt-1 text-xs leading-relaxed text-slate-600">{tier.tagline}</span>
          </button>
        );
      })}
    </div>
  );
}

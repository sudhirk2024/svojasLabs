import { Fragment, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { ARCHITECTURE_NODES } from '@/data/program';
import { cn } from '@/lib/cn';

interface LayerSelectorProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function LayerSelector({ activeId, onSelect }: LayerSelectorProps) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const focusTab = (id: string) => {
    const next = ARCHITECTURE_NODES.find((node) => node.id === id);
    if (!next) return;
    onSelect(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = ARCHITECTURE_NODES.length - 1;
    let targetIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIndex = index === last ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIndex = index === 0 ? last : index - 1;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = last;
    }

    if (targetIndex === null) return;
    event.preventDefault();
    focusTab(ARCHITECTURE_NODES[targetIndex].id);
  };

  return (
    <div
      role="tablist"
      aria-label="Production architecture layers"
      className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-0"
    >
      {ARCHITECTURE_NODES.map((node, index) => {
        const Icon = node.icon;
        const selected = node.id === activeId;

        return (
          <Fragment key={node.id}>
            <button
              ref={(element) => {
                tabRefs.current[node.id] = element;
              }}
              type="button"
              role="tab"
              id={`layer-tab-${node.id}`}
              aria-selected={selected}
              aria-controls={`layer-panel-${node.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(node.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'group relative flex flex-1 flex-col rounded-xl border p-4 text-left transition-all',
                selected
                  ? 'border-indigo-600 bg-slate-950 text-white shadow-xl shadow-indigo-500/15 ring-2 ring-indigo-500/40'
                  : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-indigo-300 hover:bg-white hover:shadow-md'
              )}
            >
              <span className="flex items-center justify-between">
                <span
                  className={cn(
                    'font-mono text-xs font-bold',
                    selected ? 'text-emerald-400' : 'text-indigo-600'
                  )}
                >
                  LAYER {node.step}
                </span>
                <span
                  className={cn(
                    'rounded-lg p-1.5',
                    selected
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-slate-200/70 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
              <span className="mt-3 text-sm font-bold leading-snug">{node.shortTitle}</span>
              <span
                className={cn('mt-1 text-xs', selected ? 'text-slate-300' : 'text-slate-500')}
              >
                {node.subtitle}
              </span>
            </button>

            {index < ARCHITECTURE_NODES.length - 1 && (
              <span
                aria-hidden="true"
                className="flex items-center justify-center py-0.5 lg:px-2 lg:py-0"
              >
                <svg
                  className="h-5 w-5 rotate-90 text-slate-400 lg:rotate-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

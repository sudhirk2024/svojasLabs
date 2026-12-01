import { AlertCircle, ArrowRight, CheckCircle2, Code2 } from 'lucide-react';
import type { ArchitectureNode } from '@/data/program';

interface LayerDetailProps {
  node: ArchitectureNode;
}

export function LayerDetail({ node }: LayerDetailProps) {
  return (
    <div
      role="tabpanel"
      id={`layer-panel-${node.id}`}
      aria-labelledby={`layer-tab-${node.id}`}
      className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl sm:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded bg-indigo-500/20 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-300">
              LAYER {node.step}
            </span>
            <span className="font-mono text-xs text-emerald-400">{node.subtitle}</span>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-white">{node.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{node.summary}</p>
        </div>

        <ul className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
          {node.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-emerald-300"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 md:grid-cols-2">
        <div>
          <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
            <Code2 className="h-4 w-4" aria-hidden="true" />
            What you engineer
          </h4>
          <ul className="mt-3 space-y-2.5">
            {node.buildItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Production failure modes you debug
          </h4>
          <ul className="mt-3 space-y-2.5">
            {node.debugItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

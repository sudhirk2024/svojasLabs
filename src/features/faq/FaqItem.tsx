import { ChevronDown } from 'lucide-react';
import type { FaqItem as FaqItemData } from '@/data/faq';
import { cn } from '@/lib/cn';

interface FaqItemProps {
  item: FaqItemData;
  index: number;
  open: boolean;
  onToggle: () => void;
}

export function FaqItem({ item, index, open, onToggle }: FaqItemProps) {
  const buttonId = `faq-button-${index}`;
  const panelId = `faq-panel-${index}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm">
      <h3>
        <button
          type="button"
          id={buttonId}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-base font-semibold text-slate-900">{item.question}</span>
          <ChevronDown
            className={cn(
              'h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200',
              open && 'rotate-180 text-indigo-600'
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600"
      >
        {item.answer}
      </div>
    </div>
  );
}

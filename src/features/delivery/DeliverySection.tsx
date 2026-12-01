import { Building2, Globe, Laptop, MapPin } from 'lucide-react';
import { DELIVERY_MODES } from '@/data/instructor';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

export function DeliverySection() {
  return (
    <Section tone="muted" divided labelledBy="delivery-heading">
      <SectionHeading
        id="delivery-heading"
        eyebrow="Dual-mode delivery"
        eyebrowIcon={<Globe className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Built for East Pune’s IT corridor — accessible across India"
      />

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {DELIVERY_MODES.map((mode) => {
          const ModeIcon = mode.icon === 'building' ? Building2 : Laptop;
          const TagIcon = mode.icon === 'building' ? MapPin : Globe;
          const indigo = mode.accent === 'indigo';

          return (
            <article
              key={mode.id}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                    indigo ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
                  )}
                >
                  <ModeIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span
                    className={cn(
                      'font-mono text-xs font-semibold uppercase',
                      indigo ? 'text-indigo-600' : 'text-emerald-600'
                    )}
                  >
                    {mode.eyebrow}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{mode.title}</h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{mode.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label={mode.tagsTitle}>
                {mode.tags.map((tag) => (
                  <li
                    key={tag}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium',
                      indigo
                        ? 'border-indigo-100 bg-indigo-50/70 text-indigo-800'
                        : 'border-emerald-100 bg-emerald-50/70 text-emerald-800'
                    )}
                  >
                    <TagIcon className="h-3 w-3" aria-hidden="true" />
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

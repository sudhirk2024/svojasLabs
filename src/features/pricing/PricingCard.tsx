import { CheckCircle2, MessageCircle } from 'lucide-react';
import type { Plan } from '@/data/pricing';
import { buildWhatsAppUrl } from '@/services/contact';
import { trackEvent } from '@/services/analytics';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { cn } from '@/lib/cn';

interface PricingCardProps {
  plan: Plan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const featured = plan.highlighted;

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between rounded-2xl p-8 animate-card-in animate-card-in-delay-2',
        featured
          ? 'border-2 border-indigo-600 bg-slate-950 text-white shadow-2xl shadow-indigo-500/15'
          : 'border border-slate-200 bg-slate-50 text-slate-900 shadow-sm transition-shadow hover:shadow-md'
      )}
    >
      {featured && plan.savingNote && (
        <div className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md">
          {plan.savingNote}
        </div>
      )}

      <div>
        <span
          className={cn(
            'font-mono text-xs font-semibold uppercase tracking-wider',
            featured ? 'text-emerald-400' : 'text-slate-500'
          )}
        >
          {plan.eyebrow}
        </span>
        <h3 className={cn('mt-2 text-2xl font-bold', featured ? 'text-white' : 'text-slate-900')}>
          {plan.name}
        </h3>

        <div className="mt-5 flex flex-wrap items-baseline gap-2">
          <span
            className={cn(
              'text-4xl font-extrabold tracking-tight',
              featured ? 'text-white' : 'text-slate-900'
            )}
          >
            {plan.price}
          </span>
          <span
            className={cn('text-sm font-medium', featured ? 'text-slate-400' : 'text-slate-500')}
          >
            {plan.priceSuffix}
          </span>
          {plan.compareAt && (
            <span className="text-sm text-slate-500 line-through">{plan.compareAt}</span>
          )}
        </div>

        <p className={cn('mt-3 text-sm', featured ? 'text-slate-300' : 'text-slate-600')}>
          {plan.description}
        </p>

        <ul
          className={cn(
            'mt-6 space-y-3 border-t pt-6 text-sm',
            featured ? 'border-slate-800 text-slate-200' : 'border-slate-200 text-slate-700'
          )}
        >
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <CheckCircle2
                className={cn(
                  'mt-0.5 h-4 w-4 shrink-0',
                  featured ? 'text-emerald-400' : 'text-indigo-600'
                )}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <ButtonLink
        href={buildWhatsAppUrl(plan.waMessage)}
        variant={featured ? 'whatsapp' : 'dark'}
        size="lg"
        fullWidth
        className="mt-8"
        onClick={() => trackEvent('plan_enquiry', { plan: plan.id })}
      >
        <MessageCircle
          className={cn('h-4 w-4', featured ? '' : 'text-emerald-400')}
          aria-hidden="true"
        />
        {plan.ctaLabel}
      </ButtonLink>
    </div>
  );
}

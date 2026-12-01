import { PLANS } from '@/data/pricing';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { PricingCard } from './PricingCard';

export function PricingSection() {
  return (
    <Section id="pricing" tone="light" labelledBy="pricing-heading">
      <SectionHeading
        id="pricing-heading"
        eyebrow="Transparent tuition"
        title="Simple, no-gimmick pricing"
        description="Same weekend access, same production codebase and direct mentorship across both plans — whether you join in Viman Nagar or live online."
        align="center"
      />

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>

      <ProvisionalNote className="mx-auto mt-8 max-w-2xl">
        Placeholder: confirm tuition figures, the pause/refund policy and the tax treatment before
        this page goes live.
      </ProvisionalNote>
    </Section>
  );
}

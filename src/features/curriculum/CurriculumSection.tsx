import { useMemo, useState } from 'react';
import { BookOpen, MessageCircle } from 'lucide-react';
import { CURRICULUM_TIERS } from '@/data/program';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { trackEvent } from '@/services/analytics';
import { TierTabs } from './TierTabs';
import { TierPanel } from './TierPanel';

export function CurriculumSection() {
  const [activeId, setActiveId] = useState('tier-1');

  const activeTier = useMemo(
    () => CURRICULUM_TIERS.find((tier) => tier.id === activeId) ?? CURRICULUM_TIERS[0],
    [activeId]
  );

  return (
    <Section id="curriculum" tone="muted" divided labelledBy="curriculum-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="curriculum-heading"
          eyebrow="6-month weekend roadmap"
          eyebrowIcon={<BookOpen className="h-3.5 w-3.5" aria-hidden="true" />}
          title="Three progressive engineering tiers"
          description="Every two-month tier culminates in a production-grade architecture milestone, reviewed line by line — not multiple-choice quizzes."
        />
        <ButtonLink
          href={buildWhatsAppUrl(
            `Hi ${CONTACT_CONFIG.instructorName}, please share the detailed 6-month Nodalix Academy Applied AI Engineering syllabus PDF.`
          )}
          variant="outline"
          size="md"
          onClick={() => trackEvent('syllabus_request', { placement: 'curriculum' })}
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          Request the full syllabus
        </ButtonLink>
      </div>

      <TierTabs activeId={activeTier.id} onSelect={setActiveId} />
      <TierPanel tier={activeTier} />
    </Section>
  );
}

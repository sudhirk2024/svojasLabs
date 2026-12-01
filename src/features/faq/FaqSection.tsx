import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/faq';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqItem } from './FaqItem';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" tone="muted" divided labelledBy="faq-heading">
      <SectionHeading
        id="faq-heading"
        eyebrow="Frequently asked questions"
        title="Straight answers for working engineers"
        align="center"
      />

      <div className="mx-auto mt-10 max-w-4xl space-y-3">
        {FAQ_ITEMS.map((item, index) => (
          <FaqItem
            key={item.question}
            item={item}
            index={index}
            open={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
          />
        ))}
      </div>
    </Section>
  );
}

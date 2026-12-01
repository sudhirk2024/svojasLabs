import { MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactDetails } from './ContactDetails';
import { EnquiryBuilder } from './EnquiryBuilder';

export function ContactSection() {
  return (
    <Section id="contact" tone="light" divided labelledBy="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow="Direct enquiries — no sales bots"
        eyebrowIcon={<MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
        title={`Speak directly with ${CONTACT_CONFIG.instructorName}`}
        description="No call centres, no lead-capture forms that disappear into a CRM. Reach out via WhatsApp, phone, email, or book a 15-minute technical fit call."
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <ContactDetails />
        <EnquiryBuilder />
      </div>
    </Section>
  );
}

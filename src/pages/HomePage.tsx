import { useSeo, SITE_URL } from '@/services/seo';
import { CONTACT_CONFIG } from '@/services/contact';
import { FAQ_ITEMS } from '@/data/faq';
import { BRAND } from '@/data/site';
import { PLANS } from '@/data/pricing';
import { HeroSection } from '@/features/hero/HeroSection';
import { ArchitectureSection } from '@/features/architecture/ArchitectureSection';
import { CurriculumSection } from '@/features/curriculum/CurriculumSection';
import { MasterclassSection } from '@/features/masterclass/MasterclassSection';
import { PricingSection } from '@/features/pricing/PricingSection';
import { DeliverySection } from '@/features/delivery/DeliverySection';
import { CohortSection } from '@/features/cohorts/CohortSection';
import { InstructorSection } from '@/features/instructor/InstructorSection';
import { CourseCatalogSection } from '@/features/courses/CourseCatalogSection';
import { ResourceTeaserSection } from '@/features/resources/ResourceTeaserSection';
import { ContactSection } from '@/features/contact/ContactSection';
import { FaqSection } from '@/features/faq/FaqSection';

/** Monthly plan price, digits only, so structured data tracks the pricing data. */
const monthlyPrice = PLANS[0].price.replace(/[^\d]/g, '');

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: CONTACT_CONFIG.brandName,
    url: SITE_URL,
    description:
      'Applied Data Science and Enterprise AI training for mid-to-senior engineers — from data foundations to production AI. Delivered on weekends in Pune and live online across India.',
    email: CONTACT_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Applied Enterprise AI Engineering',
    description:
      'A six-month weekend programme covering async FastAPI, Pydantic v2, PostgreSQL with pgvector and row-level security, hybrid retrieval, SLM cost routing, LangGraph agents and automated evaluation.',
    provider: {
      '@type': 'Organization',
      name: CONTACT_CONFIG.brandName,
      url: SITE_URL,
    },
    offers: {
      '@type': 'Offer',
      price: monthlyPrice,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/courses/enterprise-ai-engineering`,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['Onsite', 'Online'],
      courseWorkload: 'P6M',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  },
];

export function HomePage() {
  useSeo({
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'Applied Data Science & Enterprise AI — built by engineers, for engineers. A weekend programme for 3+ year engineers: production FastAPI, Pydantic v2, PostgreSQL + pgvector with RLS, hybrid RAG, SLM routing and LangGraph agents. In-person in Viman Nagar, Pune and live online across India.',
    path: '/',
    jsonLd: structuredData,
  });

  return (
    <>
      <HeroSection />
      <ArchitectureSection />
      <CurriculumSection />
      <MasterclassSection />
      <PricingSection />
      <DeliverySection />
      <CohortSection />
      <InstructorSection />
      <CourseCatalogSection />
      <ResourceTeaserSection />
      <ContactSection />
      <FaqSection />
    </>
  );
}

import { BookMarked } from 'lucide-react';
import { POSTS } from '@/data/posts';
import { useSeo } from '@/services/seo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PostCard } from '@/features/resources/PostCard';

export function ResourcesPage() {
  useSeo({
    title: 'Engineering resources — Nodalix Academy',
    description:
      'Notes on multi-tenant isolation with PostgreSQL row-level security, retrieval evaluation, and inference cost routing for production AI systems.',
    path: '/resources',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Nodalix Academy engineering resources',
      blogPost: POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        datePublished: post.publishedAt,
      })),
    },
  });

  return (
    <Section tone="light" labelledBy="resources-heading">
      <SectionHeading
        id="resources-heading"
        level="h1"
        eyebrow="Engineering notes"
        eyebrowIcon={<BookMarked className="h-3.5 w-3.5" aria-hidden="true" />}
        title="The parts that break in production"
        description="Short technical notes from the work the programme is built on. No listicles, no generative-AI hype."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}

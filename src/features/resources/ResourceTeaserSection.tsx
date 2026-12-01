import { ArrowRight, BookMarked } from 'lucide-react';
import { POSTS } from '@/data/posts';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { PostCard } from './PostCard';

export function ResourceTeaserSection() {
  return (
    <Section tone="muted" divided labelledBy="resources-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="resources-heading"
          eyebrow="Engineering notes"
          eyebrowIcon={<BookMarked className="h-3.5 w-3.5" aria-hidden="true" />}
          title="Written for the problems you actually hit"
          description="Short, opinionated notes on multi-tenant isolation, retrieval evaluation and inference cost control."
        />
        <ButtonLink to="/resources" variant="outline" size="md">
          All resources
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}

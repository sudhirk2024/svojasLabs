import { Award } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { useSeo, SITE_URL } from '@/services/seo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { CourseCard } from '@/features/courses/CourseCard';

export function CoursesPage() {
  useSeo({
    title: 'Courses — Nodalix Academy',
    description:
      'The six-month Applied Enterprise AI Engineering programme plus focused intensives on production RAG, LangGraph agent systems and FastAPI backends.',
    path: '/courses',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: COURSES.map((course, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: course.title,
        url: `${SITE_URL}/courses/${course.slug}`,
      })),
    },
  });

  return (
    <Section tone="light" labelledBy="catalogue-heading">
      <SectionHeading
        id="catalogue-heading"
        level="h1"
        eyebrow="Course catalogue"
        eyebrowIcon={<Award className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Choose the depth you need"
        description="Start with the full six-month programme, or take a single intensive if one layer of the stack is the gap."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {COURSES.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>

      <ProvisionalNote className="mt-8">
        The intensives marked “Planned” are previews, not scheduled products. Their dates, pricing
        and final module lists are still to be confirmed.
      </ProvisionalNote>
    </Section>
  );
}

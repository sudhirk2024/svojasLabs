import { Award, ArrowRight } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CourseCard } from './CourseCard';

export function CourseCatalogSection() {
  return (
    <Section tone="light" labelledBy="courses-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="courses-heading"
          eyebrow="Course catalogue"
          eyebrowIcon={<Award className="h-3.5 w-3.5" aria-hidden="true" />}
          title="One flagship programme, focused intensives"
          description="The six-month programme is the core track. Shorter intensives cover a single layer of the stack without the full commitment."
        />
        <ButtonLink to="/courses" variant="outline" size="md">
          Browse all courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {COURSES.slice(0, 3).map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </Section>
  );
}

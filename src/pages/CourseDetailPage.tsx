import { useParams } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COURSES, findCourse } from '@/data/courses';
import { useSeo, SITE_URL } from '@/services/seo';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CourseOverview } from '@/features/courses/CourseOverview';
import { CourseModules } from '@/features/courses/CourseModules';
import { CourseCard } from '@/features/courses/CourseCard';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = findCourse(slug);

  useSeo({
    title: course ? `${course.title} — Nodalix Academy` : 'Course not found — Nodalix Academy',
    description: course?.summary ?? 'This course could not be found.',
    path: `/courses/${slug ?? ''}`,
    jsonLd: course
      ? {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          description: course.summary,
          url: `${SITE_URL}/courses/${course.slug}`,
          provider: { '@type': 'Organization', name: CONTACT_CONFIG.brandName, url: SITE_URL },
        }
      : undefined,
  });

  if (!course) {
    return (
      <Section tone="light">
        <SectionHeading
          level="h1"
          eyebrow="404"
          title="That course does not exist"
          description="The catalogue may have changed. Browse the current programmes instead."
        />
        <ButtonLink to="/courses" variant="primary" size="md" className="mt-6">
          Back to all courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </Section>
    );
  }

  const related = COURSES.filter((item) => item.slug !== course.slug).slice(0, 3);

  return (
    <>
      <CourseOverview course={course} />

      <Section tone="light" labelledBy="modules-heading">
        <SectionHeading
          id="modules-heading"
          eyebrow={course.status === 'planned' ? 'Planned syllabus' : 'Syllabus'}
          title={course.status === 'planned' ? 'What this intensive will cover' : 'Module by module'}
          description={
            course.status === 'planned'
              ? 'This intensive is not yet scheduled. The outline below is the intended scope and may change.'
              : 'Each tier ends in a reviewed architecture milestone, not a quiz.'
          }
        />

        {course.status === 'planned' && (
          <ProvisionalNote className="mt-6 max-w-2xl">
            Planned offering — dates, pricing and final module list are not yet confirmed.
          </ProvisionalNote>
        )}

        <div className="mt-8">
          <CourseModules tierIds={course.tierIds} />
        </div>
      </Section>

      <Section tone="muted" divided>
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure which track fits?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Send your current stack and target role. You will get a straight answer about fit — and
            a refusal if the programme is wrong for you.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={buildWhatsAppUrl(
                `Hi ${CONTACT_CONFIG.instructorName}, I'd like a fit check for ${course.title}. My stack is:`
              )}
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </ButtonLink>
            <ButtonLink to="/#cohorts" variant="on-dark-outline" size="lg">
              View cohort dates
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="light" labelledBy="related-heading">
        <SectionHeading
          id="related-heading"
          eyebrow="Keep exploring"
          title="Other courses"
          description="Every track shares the same production-first stance; only the depth changes."
        />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <CourseCard key={item.slug} course={item} />
          ))}
        </div>
      </Section>
    </>
  );
}

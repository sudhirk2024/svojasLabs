import { ArrowRight, Clock, Layers, Signal } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '@/data/courses';
import { Badge } from '@/components/ui/Badge';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const planned = course.status === 'planned';

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md animate-card-in animate-card-in-delay-1">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={planned ? 'slate' : 'indigo'} size="sm">
          {course.kind}
        </Badge>
        <Badge tone={planned ? 'amber' : 'emerald'} size="sm">
          {planned ? 'Planned' : 'Open for enrolment'}
        </Badge>
      </div>

      <h3 className="mt-3 text-lg font-bold text-slate-900">{course.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>

      <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <dt className="sr-only">Duration</dt>
          <dd>{course.duration}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <dt className="sr-only">Mode</dt>
          <dd>{course.mode}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Signal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <dt className="sr-only">Level</dt>
          <dd>{course.level}</dd>
        </div>
      </dl>

      <div className="flex-1" />

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <span className="font-mono text-xs font-semibold text-slate-700">{course.priceLabel}</span>
        <Link
          to={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          View course
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

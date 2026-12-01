import { useSeo } from '@/services/seo';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function NotFoundPage() {
  useSeo({
    title: 'Page not found — Nodalix Academy',
    description: 'The page you requested does not exist.',
    path: '/404',
  });

  return (
    <Container className="py-24 text-center">
      <p className="font-mono text-sm font-semibold uppercase tracking-widest text-indigo-600">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">This page moved on</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">
        The link is stale, but the programme is not. Start from the programme overview or the course
        catalogue.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink to="/" variant="primary" size="lg">
          Back to the programme
        </ButtonLink>
        <ButtonLink to="/courses" variant="outline" size="lg">
          Browse courses
        </ButtonLink>
      </div>
    </Container>
  );
}

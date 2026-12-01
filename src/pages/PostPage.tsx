import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { findPost } from '@/data/posts';
import { useSeo, SITE_URL } from '@/services/seo';
import { CONTACT_CONFIG } from '@/services/contact';
import { formatPostDate } from '@/features/resources/formatPostDate';
import { ArticleBody } from '@/features/resources/ArticleBody';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { ProvisionalNote } from '@/components/ui/ProvisionalNote';

export function PostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = findPost(slug);

  useSeo({
    title: post ? `${post.title} — Nodalix Academy` : 'Resource not found — Nodalix Academy',
    description: post?.excerpt ?? 'This resource could not be found.',
    path: `/resources/${slug ?? ''}`,
    type: 'article',
    jsonLd: post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          author: { '@type': 'Organization', name: CONTACT_CONFIG.brandName },
          publisher: { '@type': 'Organization', name: CONTACT_CONFIG.brandName },
          mainEntityOfPage: `${SITE_URL}/resources/${post.slug}`,
        }
      : undefined,
  });

  if (!post) {
    return (
      <Container className="py-20">
        <h1 className="text-3xl font-bold text-slate-900">Resource not found</h1>
        <p className="mt-2 text-slate-600">This article may have moved or been renamed.</p>
        <ButtonLink to="/resources" variant="primary" size="md" className="mt-6">
          Back to resources
        </ButtonLink>
      </Container>
    );
  }

  return (
    <article>
      <Container className="max-w-3xl py-14 sm:py-16">
        <Link
          to="/resources"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All resources
        </Link>

        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {post.category}
        </p>
        <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-200 pb-6 text-xs text-slate-500">
          <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {formatPostDate(post.publishedAt)}
          </time>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
          <span>{post.author}</span>
        </div>

        <div className="mt-8">
          <ArticleBody blocks={post.blocks} />
        </div>

        <ProvisionalNote className="mt-8">
          Editorial placeholder: add a named author, review date and canonical URL before promoting
          this article.
        </ProvisionalNote>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white">
          <h2 className="text-xl font-bold">Build this rather than read about it</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            The six-month programme covers isolation, retrieval evaluation and cost routing as
            working code, reviewed line by line.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/#masterclass" variant="primary" size="md">
              Reserve the free masterclass
            </ButtonLink>
            <ButtonLink to="/courses" variant="on-dark-outline" size="md">
              Compare courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </article>
  );
}

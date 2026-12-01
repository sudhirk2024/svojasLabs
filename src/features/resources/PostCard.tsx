import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Post } from '@/data/posts';
import { formatPostDate } from './formatPostDate';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
          {post.category}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {post.readingMinutes} min read
        </span>
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
        <Link to={`/resources/${post.slug}`} className="hover:text-indigo-700">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>

      <div className="flex-1" />

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <time dateTime={post.publishedAt} className="text-xs text-slate-500">
          {formatPostDate(post.publishedAt)}
        </time>
        <Link
          to={`/resources/${post.slug}`}
          className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          aria-label={`Read ${post.title}`}
        >
          Read
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

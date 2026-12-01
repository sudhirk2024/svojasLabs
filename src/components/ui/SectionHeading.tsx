import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReveal } from '@/lib/useReveal';
import { Badge } from './Badge';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  /** Use `h1` when the heading is the page's top-level title. */
  level?: 'h1' | 'h2';
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  id,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = 'left',
  tone = 'light',
  level = 'h2',
  className,
  children,
}: SectionHeadingProps) {
  const Heading = level;
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <div
      ref={revealRef}
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <Badge tone={tone === 'dark' ? 'on-dark' : 'indigo'}>
        {eyebrowIcon}
        {eyebrow}
      </Badge>
      <Heading
        id={id}
        className={cn(
          'mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl',
          tone === 'dark' ? 'text-white' : 'text-slate-900'
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            'mt-3 text-base sm:text-lg',
            tone === 'dark' ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

type Tone = 'light' | 'muted' | 'dark';

interface SectionProps {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  /** Renders a top hairline, used to separate same-tone sections. */
  divided?: boolean;
}

const TONE_CLASSES: Record<Tone, string> = {
  light: 'bg-white text-slate-900',
  muted: 'bg-slate-50 text-slate-900',
  dark: 'bg-slate-950 text-white',
};

export function Section({
  id,
  tone = 'light',
  children,
  className,
  containerClassName,
  labelledBy,
  divided = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'scroll-mt-24 py-20 sm:py-24',
        TONE_CLASSES[tone],
        divided && 'border-t border-slate-200',
        tone === 'dark' && divided && 'border-slate-800',
        className
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

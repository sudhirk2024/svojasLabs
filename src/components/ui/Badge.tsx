import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeTone = 'indigo' | 'emerald' | 'slate' | 'amber' | 'on-dark';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  size?: BadgeSize;
  className?: string;
  /** Renders a leading pulsing dot, used for live/availability states. */
  dot?: boolean;
  as?: 'span' | 'div';
}

const TONES: Record<BadgeTone, string> = {
  indigo: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  emerald: 'border-emerald-100 bg-emerald-50 text-emerald-800',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  'on-dark': 'border-indigo-500/30 bg-indigo-500/10 text-indigo-200',
};

const SIZES: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
};

export function Badge({
  children,
  tone = 'indigo',
  size = 'md',
  className,
  dot = false,
  as: Tag = 'span',
}: BadgeProps) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-mono font-semibold uppercase tracking-wider',
        TONES[tone],
        SIZES[size],
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />}
      {children}
    </Tag>
  );
}

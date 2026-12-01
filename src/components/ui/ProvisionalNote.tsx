import { Info } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ProvisionalNoteProps {
  children: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Visible marker for content that must be confirmed before launch. Keeping it a
 * component (rather than a comment) makes placeholders impossible to miss in
 * review and trivial to remove once the real content lands.
 */
export function ProvisionalNote({ children, tone = 'light', className }: ProvisionalNoteProps) {
  return (
    <p
      className={cn(
        'flex items-start gap-2 rounded-lg border px-3 py-2 text-[11px] leading-relaxed',
        tone === 'dark'
          ? 'border-amber-500/30 bg-amber-500/10 text-amber-200'
          : 'border-amber-200 bg-amber-50 text-amber-800',
        className
      )}
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

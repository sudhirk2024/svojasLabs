import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'whatsapp'
  | 'dark'
  | 'outline'
  | 'on-dark-outline';

type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonLinkProps {
  children: ReactNode;
  /** Internal route, including in-page hashes such as `/#pricing`. */
  to?: string;
  /** External URL or a raw anchor. Rendered as a plain `<a>`. */
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
  'aria-label'?: string;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 focus-visible:ring-indigo-400',
  secondary:
    'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 focus-visible:ring-emerald-400',
  whatsapp:
    'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 focus-visible:ring-emerald-400',
  dark: 'border border-slate-900 bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-500',
  outline:
    'border border-slate-300 bg-white text-slate-800 shadow-sm hover:border-indigo-400 hover:text-indigo-700 focus-visible:ring-indigo-400',
  'on-dark-outline':
    'border border-slate-700 bg-slate-900/80 text-emerald-300 hover:border-emerald-500/50 hover:bg-slate-800 focus-visible:ring-emerald-400',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
};

export function ButtonLink({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  fullWidth = false,
  onClick,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  const external = Boolean(href && /^https?:/.test(href));

  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}

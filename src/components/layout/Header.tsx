import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Menu, MessageCircle, Terminal, X } from 'lucide-react';
import { PRIMARY_NAV } from '@/data/site';
import { buildWhatsAppUrl, CONTACT_CONFIG, generalEnquiryMessage } from '@/services/contact';
import { trackEvent } from '@/services/analytics';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/ButtonLink';

function isActiveLink(href: string, pathname: string, hash: string): boolean {
  if (href.startsWith('/#')) {
    return pathname === '/' && hash === href.slice(1);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Close the drawer whenever the route or anchor changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage());

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:ring-offset-slate-950"
          aria-label={`${CONTACT_CONFIG.brandName} home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-lg shadow-indigo-500/20">
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-white">
                {CONTACT_CONFIG.brandName}
              </span>
              <span className="hidden rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-block">
                Applied AI
              </span>
            </span>
            <span className="hidden text-[11px] text-slate-400 sm:block">
              Viman Nagar, Pune • Pan-India live
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {PRIMARY_NAV.map((link) => {
            const active = isActiveLink(link.href, pathname, hash);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'rounded text-sm font-medium transition-colors focus-visible:ring-offset-slate-950',
                  active ? 'text-white' : 'text-slate-300 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ButtonLink
            to="/#masterclass"
            variant="primary"
            size="sm"
            className="hidden xl:inline-flex"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Free masterclass
          </ButtonLink>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { placement: 'header' })}
            className="hidden items-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:ring-emerald-400 focus-visible:ring-offset-slate-950 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 hover:text-white focus-visible:ring-offset-slate-950 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-slate-800 bg-slate-950 px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV.map((link) => {
              const active = isActiveLink(link.href, pathname, hash);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium',
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <ButtonLink
              to="/#contact"
              variant="secondary"
              size="md"
              fullWidth
              className="mt-3"
            >
              Build a WhatsApp enquiry
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}

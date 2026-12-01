import { Link } from 'react-router-dom';
import { Calendar, Linkedin, Mail, Terminal } from 'lucide-react';
import { FOOTER_NAV } from '@/data/site';
import { buildMailtoUrl, CONTACT_CONFIG } from '@/services/contact';
import { trackEvent } from '@/services/analytics';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-14 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-offset-slate-950"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-white">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-white">{CONTACT_CONFIG.brandName}</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              Applied enterprise AI engineering for mid-to-senior developers. Weekend in-person in
              Viman Nagar, Pune and live online across India.
            </p>
            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_click', { channel: 'linkedin', placement: 'footer' })}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          {FOOTER_NAV.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-xs text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {CONTACT_CONFIG.brandName}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {CONTACT_CONFIG.lumaMasterclassReady && (
              <a
                href={CONTACT_CONFIG.lumaMasterclassUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_click', { channel: 'luma', placement: 'footer' })}
                className="inline-flex items-center gap-1.5 hover:text-slate-300"
              >
                <Calendar className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Luma masterclass
              </a>
            )}
            <a
              href={buildMailtoUrl()}
              onClick={() => trackEvent('contact_click', { channel: 'email', placement: 'footer' })}
              className="inline-flex items-center gap-1.5 hover:text-slate-300"
            >
              <Mail className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              {CONTACT_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, generalEnquiryMessage } from '@/services/contact';
import { trackEvent } from '@/services/analytics';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(generalEnquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { placement: 'floating' })}
      aria-label="Chat with Nodalix Academy on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-400 focus-visible:ring-emerald-400"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp enquiry</span>
    </a>
  );
}

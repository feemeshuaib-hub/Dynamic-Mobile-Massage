import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello Dynamic Mobile Massage, I would like to book an appointment.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dynamic Mobile Massage on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-[#15130F] px-4 py-3.5 sm:px-5 text-white border border-[#C79E43] shadow-[0_12px_30px_-8px_rgba(21,19,15,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#241E14]"
    >
      <MessageCircle className="h-5 w-5 text-[#D9B96A] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-[0.8125rem] font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Booking
      </span>
    </a>
  );
}

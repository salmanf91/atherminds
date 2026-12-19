import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import Icon from '@/components/Icon';
import { COMPANY, getWhatsAppHref } from '@/data/company';

/**
 * Sticky bottom conversion bar shown on mobile viewports only.
 */
export default function MobileActionBar() {
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = Boolean(COMPANY.whatsappNumber);

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-night border-t border-line-dark px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-3">
        <Link
          href="/contact"
          className="flex-1 min-h-[48px] bg-cobalt hover:bg-cobalt-deep text-white px-4 py-2.5 rounded-[10px] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Get a Quote</span>
          <Icon name="arrow_forward" className="text-base" />
        </Link>

        <a
          href={whatsappHref}
          target={isExternalWhatsapp ? '_blank' : undefined}
          rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
          aria-label="Chat on WhatsApp"
          className="min-h-[48px] px-4 py-2.5 rounded-[10px] border border-line-dark bg-ink text-sage-soft font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

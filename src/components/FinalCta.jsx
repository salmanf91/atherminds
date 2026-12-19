import { MessageCircle } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';
import { COMPANY, getWhatsAppHref } from '@/data/company';

export default function FinalCta() {
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = Boolean(COMPANY.whatsappNumber);

  return (
    <section
      id="final-cta"
      className="section-pad relative overflow-hidden bg-night bg-grain text-white"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            dark
            eyebrow="Start Your Build"
            title="Ready to build software your business"
            highlight="actually owns?"
            description="Talk directly with our engineers in Mangaluru. You will leave the call with a clear scope, realistic timeline, and INR quote—no sales layers."
          />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href="/contact" variant="primary" icon="arrow_forward">
              Book Free Architecture Audit
            </ButtonLink>

            <a
              href={whatsappHref}
              target={isExternalWhatsapp ? '_blank' : undefined}
              rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[10px] border border-line-dark bg-ink hover:border-sage-soft text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-sage-soft" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="p-6 sm:p-8 rounded-[16px] border border-line-dark bg-ink space-y-4">
            <div className="flex items-center gap-2 type-mono-label text-sage-soft">
              <SparkMark className="w-3.5 h-3.5 shrink-0" />
              <span>Direct Contact</span>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <span className="block font-mono text-[11px] uppercase text-ink-muted">Email</span>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-white font-semibold hover:text-sage-soft transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>

              {COMPANY.phone && COMPANY.phoneHref && (
                <div>
                  <span className="block font-mono text-[11px] uppercase text-ink-muted">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-white font-semibold hover:text-sage-soft transition-colors"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              )}

              <div>
                <span className="block font-mono text-[11px] uppercase text-ink-muted">Office</span>
                <p className="text-white/90">
                  {COMPANY.streetAddress ? `${COMPANY.streetAddress}, ` : ''}
                  {COMPANY.displayLocation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

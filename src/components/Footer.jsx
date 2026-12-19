import Link from 'next/link';
import { servicesList } from '@/data/servicesData';
import { COMPANY, getWhatsAppHref } from '@/data/company';
import { SparkDivider, SparkMark } from '@/components/SparkMotif';
import MobileActionBar from '@/components/MobileActionBar';

/**
 * Shared dark footer used across Home and all inner pages.
 */
export default function Footer() {
  const year = 2026;
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = Boolean(COMPANY.whatsappNumber);

  return (
    <footer className="w-full bg-night bg-grain text-white border-t border-line-dark pb-20 lg:pb-0">
      <div className="container-page px-5 sm:px-6 md:px-12 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand wordmark and summary */}
          {/* TODO(owner): provide white/light SVG wordmark variant for dark footer background */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <SparkMark className="w-6 h-6 shrink-0" />
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {COMPANY.name}
              </span>
            </Link>

            <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
              {COMPANY.tagline}
            </p>

            {/* Contact summary from src/data/company.js */}
            <div className="space-y-1.5 pt-2 text-sm text-ink-muted">
              <p>{COMPANY.streetAddress || COMPANY.displayLocation}</p>
              <p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-white hover:text-sage-soft transition-colors font-medium"
                >
                  {COMPANY.email}
                </a>
              </p>
              {COMPANY.phone && COMPANY.phoneHref && (
                <p>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-white hover:text-sage-soft transition-colors font-medium"
                  >
                    {COMPANY.phone}
                  </a>
                </p>
              )}
              <p className="pt-1">
                <Link
                  href={whatsappHref}
                  target={isExternalWhatsapp ? '_blank' : undefined}
                  rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sage-soft hover:underline"
                >
                  WhatsApp / Direct Consultation →
                </Link>
              </p>
            </div>
          </div>

          {/* Services column generated from servicesList */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="type-mono-label text-sage-soft">Services</h3>
            <ul className="space-y-2.5">
              {servicesList.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-sm text-ink-muted hover:text-white transition-colors"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="type-mono-label text-sage-soft">Company &amp; Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/methodology" className="text-sm text-ink-muted hover:text-white transition-colors">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-sm text-ink-muted hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/company" className="text-sm text-ink-muted hover:text-white transition-colors">
                  About Atherminds
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ink-muted hover:text-white transition-colors">
                  Book Architecture Audit
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-ink-muted hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-ink-muted hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <SparkDivider dark />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            © {year} {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            {COMPANY.displayLocation}
          </p>
        </div>
      </div>
      <MobileActionBar />
    </footer>
  );
}

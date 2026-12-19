'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import Icon from '@/components/Icon';
import { servicesList } from '@/data/servicesData';
import { COMPANY, getWhatsAppHref } from '@/data/company';

/**
 * Shared sticky site header used across Home and all inner pages.
 * Transparent over dark heroes when unscrolled, solid paper on scroll.
 */
export default function Navbar({ overDarkHero = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDarkBar = overDarkHero && !scrolled && !mobileMenuOpen;
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = Boolean(COMPANY.whatsappNumber);

  const navLinkClass = (active) => {
    if (isDarkBar) {
      return active
        ? 'text-sage-soft'
        : 'text-paper/90 hover:text-white';
    }
    return active ? 'text-cobalt' : 'text-ink hover:text-cobalt';
  };

  return (
    <header
      id="main-nav"
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isDarkBar
          ? 'bg-ink/95 border-b border-line-dark text-white'
          : 'bg-paper/95 border-b border-line text-ink shadow-[0_6px_20px_-10px_rgba(14,26,51,0.1)]'
      }`}
    >
      <div className="flex justify-between items-center w-full max-w-[1280px] mx-auto h-20 px-5 sm:px-6 md:px-12 gap-4">
        {/* Brand logo */}
        {/* TODO(owner): provide vector logo (public/logo.svg), transparent PNG, and white/light logo for dark backgrounds */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex items-center shrink-0 rounded-md transition-colors ${
            isDarkBar ? 'bg-white/95 px-2.5 py-1' : 'py-1'
          }`}
        >
          <Image
            src="/logo.png"
            alt="Atherminds"
            width={512}
            height={107}
            priority
            className="h-7 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={`transition-colors text-xs font-semibold tracking-wider uppercase py-2 ${navLinkClass(
              pathname === '/'
            )}`}
          >
            Home
          </Link>

          {/* Services mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 transition-colors text-xs font-semibold tracking-wider uppercase py-2 bg-transparent border-0 cursor-pointer ${navLinkClass(
                pathname?.startsWith('/services')
              )}`}
            >
              <span>Services</span>
              <Icon name="expand_more" className="text-base" />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[680px] z-50">
                <div className="bg-white text-ink rounded-2xl border border-line shadow-[var(--shadow-elevated)] p-4">
                  <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-line">
                    <span className="type-mono-label text-sage-deep">Engineering Services</span>
                    <span className="text-xs text-slate-ink">Custom-built &amp; client-owned</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {servicesList.map((srv) => {
                      const href = `/services/${srv.slug}`;
                      const active = pathname === href;
                      return (
                        <Link
                          key={srv.slug}
                          href={href}
                          onClick={() => setServicesOpen(false)}
                          className={`group flex items-start gap-3 p-3 rounded-xl transition-colors ${
                            active
                              ? 'bg-cobalt-mist text-cobalt'
                              : 'hover:bg-mist text-ink'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? 'bg-cobalt text-white'
                                : 'bg-paper border border-line text-cobalt group-hover:bg-cobalt group-hover:text-white transition-colors'
                            }`}
                          >
                            <Icon name={srv.icon} className="text-base" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-xs font-bold leading-snug">{srv.name}</span>
                            <span className="block text-[11px] text-slate-ink line-clamp-2 mt-0.5 leading-snug">
                              {srv.shortDesc}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/methodology"
            className={`transition-colors text-xs font-semibold tracking-wider uppercase py-2 ${navLinkClass(
              pathname === '/methodology'
            )}`}
          >
            Methodology
          </Link>

          <Link
            href="/case-studies"
            className={`transition-colors text-xs font-semibold tracking-wider uppercase py-2 ${navLinkClass(
              pathname === '/case-studies'
            )}`}
          >
            Case Studies
          </Link>

          <Link
            href="/company"
            className={`transition-colors text-xs font-semibold tracking-wider uppercase py-2 ${navLinkClass(
              pathname === '/company'
            )}`}
          >
            Company
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {isExternalWhatsapp ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className={`w-11 h-11 rounded-[10px] border flex items-center justify-center transition-colors ${
                isDarkBar
                  ? 'border-line-dark text-sage-soft hover:bg-white/10'
                  : 'border-line text-sage-deep hover:border-sage-deep hover:bg-sage-mist'
              }`}
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={whatsappHref}
              aria-label="WhatsApp or direct inquiry"
              title="Message us on WhatsApp or via Contact"
              className={`w-11 h-11 rounded-[10px] border flex items-center justify-center transition-colors ${
                isDarkBar
                  ? 'border-line-dark text-sage-soft hover:bg-white/10'
                  : 'border-line text-sage-deep hover:border-sage-deep hover:bg-sage-mist'
              }`}
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </Link>
          )}

          <Link
            href="/contact"
            className="min-h-[44px] bg-cobalt hover:bg-cobalt-deep text-white px-5 py-2.5 rounded-[10px] font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2"
          >
            <span>Book Free Architecture Audit</span>
            <Icon name="arrow_forward" className="text-sm" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href={whatsappHref}
            target={isExternalWhatsapp ? '_blank' : undefined}
            rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
            aria-label="WhatsApp Inquiry"
            className={`w-12 h-12 rounded-[10px] border flex items-center justify-center ${
              isDarkBar
                ? 'border-line-dark text-sage-soft'
                : 'border-line text-sage-deep'
            }`}
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`w-12 h-12 rounded-[10px] flex items-center justify-center transition-colors ${
              isDarkBar ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-mist'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Full-screen mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-paper text-ink overflow-y-auto px-5 py-6 flex flex-col gap-2 border-t border-line">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-b border-line"
          >
            <span>Home</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt" />
          </Link>

          <div className="pt-2 pb-1">
            <span className="type-mono-label text-sage-deep px-3 block mb-2">Services</span>
            <div className="space-y-1">
              {servicesList.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[48px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold ${
                    pathname === `/services/${srv.slug}`
                      ? 'bg-cobalt-mist text-cobalt'
                      : 'text-ink hover:bg-mist'
                  }`}
                >
                  <Icon name={srv.icon} className="text-base text-cobalt shrink-0" />
                  <span>{srv.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/methodology"
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-line"
          >
            <span>Methodology</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt" />
          </Link>
          <Link
            href="/case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-line"
          >
            <span>Case Studies</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt" />
          </Link>
          <Link
            href="/company"
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-b border-line"
          >
            <span>Company</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt" />
          </Link>

          <div className="pt-4 space-y-3 mt-auto">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] w-full bg-cobalt hover:bg-cobalt-deep text-white px-5 py-3.5 rounded-[10px] font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Book Free Architecture Audit</span>
              <Icon name="arrow_forward" className="text-base" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

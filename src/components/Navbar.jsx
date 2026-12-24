'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import Icon from '@/components/Icon';
import Logo from '@/components/Logo';
import { SparkMark } from '@/components/SparkMotif';
import { servicesList } from '@/data/servicesData';
import { COMPANY, getWhatsAppHref } from '@/data/company';

/**
 * Shared dark navbar (NAV_STYLE = "dark").
 * Transparent over dark heroes when unscrolled; ink/85 + backdrop blur after 24px scroll.
 * Pages starting with a light section can pass overDarkHero={false} for a light header.
 */
export default function Navbar({ overDarkHero = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const useDarkSurface = overDarkHero || mobileMenuOpen;
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = Boolean(COMPANY.whatsappNumber);

  const headerClass = useDarkSurface
    ? mobileMenuOpen
      ? 'bg-ink border-b border-white/10 text-white'
      : scrolled
        ? 'bg-ink/85 backdrop-blur-md border-b border-white/10 text-white shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)]'
        : 'bg-transparent border-b border-white/10 text-white'
    : scrolled
      ? 'bg-paper/95 backdrop-blur-md border-b border-line text-ink shadow-[0_6px_20px_-10px_rgba(14,26,51,0.1)]'
      : 'bg-paper border-b border-line text-ink';

  const navLinkClass = (active) => {
    if (useDarkSurface) {
      return active
        ? 'text-sage-soft'
        : 'text-white/80 hover:text-white';
    }
    return active ? 'text-cobalt' : 'text-ink/80 hover:text-cobalt';
  };

  const renderNavLink = (href, label, active) => (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 transition-colors text-xs font-semibold tracking-wider uppercase py-2 ${navLinkClass(
        active
      )}`}
    >
      {active && useDarkSurface && <SparkMark className="w-3 h-3 shrink-0" />}
      <span>{label}</span>
    </Link>
  );

  return (
    <>
      <header
        id="main-nav"
        className={`fixed top-0 inset-x-0 z-50 h-20 w-full transition-[background-color,box-shadow,border-color] duration-200 ${headerClass}`}
      >
      <div className="relative flex justify-between items-center w-full max-w-[1280px] mx-auto h-20 px-5 sm:px-6 md:px-12 gap-4">
        {/* Brand logo — transparent PNG directly on surface, zero box/pill */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center shrink-0 py-1 focus-visible:rounded-md"
          aria-label="Atherminds home"
        >
          <Logo
            surface={useDarkSurface ? 'dark' : 'light'}
            priority
            className="h-7 sm:h-8 w-auto transition-opacity duration-200"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 h-full">
          {renderNavLink('/', 'Home', pathname === '/')}

          {/* Services mega-menu */}
          <div
            className="h-full flex items-center"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 transition-colors text-xs font-semibold tracking-wider uppercase py-2 bg-transparent border-0 cursor-pointer ${navLinkClass(
                pathname?.startsWith('/services')
              )}`}
            >
              {pathname?.startsWith('/services') && useDarkSurface && (
                <SparkMark className="w-3 h-3 shrink-0" />
              )}
              <span>Services</span>
              <Icon name="expand_more" className="text-base" />
            </button>

            {servicesOpen && (
              <div className="absolute top-full right-5 sm:right-6 md:right-12 pt-2 w-[960px] max-w-[calc(100%-2.5rem)] md:max-w-[calc(100%-6rem)] z-50">
                <div className="bg-white text-ink rounded-2xl border border-line shadow-[var(--shadow-elevated)] p-4 max-h-[78vh] overflow-y-auto">
                  <div className="flex items-center justify-between px-2 pb-2.5 mb-2.5 border-b border-line">
                    <span className="type-mono-label text-sage-deep">Services</span>
                    <span className="text-xs text-slate-ink">Engineering, design &amp; growth</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {servicesList.map((srv) => {
                      const href = `/services/${srv.slug}`;
                      const active = pathname === href;
                      return (
                        <Link
                          key={srv.slug}
                          href={href}
                          onClick={() => setServicesOpen(false)}
                          className={`group flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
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

          {renderNavLink('/methodology', 'Methodology', pathname === '/methodology')}
          {renderNavLink('/case-studies', 'Case Studies', pathname === '/case-studies')}
          {renderNavLink('/company', 'Company', pathname === '/company')}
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
                useDarkSurface
                  ? 'border-white/20 text-sage-soft hover:bg-white/10 hover:border-sage-soft/60'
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
                useDarkSurface
                  ? 'border-white/20 text-sage-soft hover:bg-white/10 hover:border-sage-soft/60'
                  : 'border-line text-sage-deep hover:border-sage-deep hover:bg-sage-mist'
              }`}
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </Link>
          )}

          <Link
            href="/contact"
            className="group relative overflow-hidden min-h-[44px] bg-cobalt hover:bg-cobalt-deep text-white px-5 py-2.5 rounded-[10px] font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{
                background: 'linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)',
              }}
            />
            <span>Book Free Architecture Audit</span>
            <Icon name="arrow_forward" className="text-sm transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile menu actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={whatsappHref}
            target={isExternalWhatsapp ? '_blank' : undefined}
            rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
            aria-label="WhatsApp Inquiry"
            className={`w-11 h-11 rounded-[10px] border flex items-center justify-center ${
              useDarkSurface
                ? 'border-white/20 text-sage-soft'
                : 'border-line text-sage-deep'
            }`}
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`w-11 h-11 rounded-[10px] flex items-center justify-center transition-colors ${
              useDarkSurface ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-mist'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-2xl" />
          </button>
        </div>
      </div>
      </header>

      {/* Full-screen dark mobile drawer (rendered outside <header> so backdrop-filter never clips fixed positioning) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-ink text-white overflow-y-auto px-5 py-6 flex flex-col gap-2 border-t border-white/10">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-b border-white/10 ${
              pathname === '/' ? 'text-sage-soft' : 'text-white'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {pathname === '/' && <SparkMark className="w-3 h-3 shrink-0" />}
              <span>Home</span>
            </span>
            <Icon name="arrow_forward" className="text-sm text-cobalt-soft" />
          </Link>

          <div className="pt-2 pb-1">
            <span className="type-mono-label text-sage-soft px-3 block mb-2">Services</span>
            <div className="space-y-1">
              {servicesList.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[48px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold ${
                    pathname === `/services/${srv.slug}`
                      ? 'bg-white/10 text-sage-soft'
                      : 'text-white/85 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon name={srv.icon} className="text-base text-cobalt-soft shrink-0" />
                  <span>{srv.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/methodology"
            onClick={() => setMobileMenuOpen(false)}
            className={`min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-white/10 ${
              pathname === '/methodology' ? 'text-sage-soft' : 'text-white'
            }`}
          >
            <span>Methodology</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt-soft" />
          </Link>
          <Link
            href="/case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className={`min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-white/10 ${
              pathname === '/case-studies' ? 'text-sage-soft' : 'text-white'
            }`}
          >
            <span>Case Studies</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt-soft" />
          </Link>
          <Link
            href="/company"
            onClick={() => setMobileMenuOpen(false)}
            className={`min-h-[48px] flex items-center justify-between px-3 rounded-lg text-sm font-bold border-t border-b border-white/10 ${
              pathname === '/company' ? 'text-sage-soft' : 'text-white'
            }`}
          >
            <span>Company</span>
            <Icon name="arrow_forward" className="text-sm text-cobalt-soft" />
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
    </>
  );
}

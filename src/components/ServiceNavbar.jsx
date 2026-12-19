'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const serviceLinks = [
  { slug: 'custom-software-development', label: 'Custom Software Development' },
  { slug: 'web-applications', label: 'Web Applications' },
  { slug: 'mobile-app-development', label: 'Mobile App Development' },
  { slug: 'product-engineering', label: 'Product Engineering' },
  { slug: 'cloud-solutions', label: 'Cloud Solutions' },
  { slug: 'api-integration-automation', label: 'API Integration & Automation' },
  { slug: 'erpnext-implementation', label: 'ERPNext Implementation' },
];

export default function ServiceNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, targetId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('final-cta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      id="main-nav"
      className={`sticky top-0 z-50 w-full border-b border-white/40 transition-all duration-300 ${
        scrolled ? 'nav-scrolled bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <div className="flex justify-between items-center w-full max-w-[1440px] mx-auto h-20 px-5 sm:px-6 md:px-12">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          {!imageError ? (
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxFlLqIh3IUwy6EnY4Kp_PnAjMJLsZZKS62zKePMtYxGqgxQrivBQYzCJ6YMacmyN9LkT-v-BwKdd9-DbRKYsYPAUI5IPrBGX6WImEQ6l0ncIxafJ46UhRwtqayL2msU2TXkW8bYif0sEnl7qzes4tYxDAXtN9UnY7zEZIA2a8x4wma0fXKHIepyW4XO-vmeyusbeXoZdBjBysX8doEU1RE6CDJ5aMQnoT_LklN4AFU-9YFOnwx8KID132efw3S_LmRDs"
              alt="Atherminds Logo"
              className="h-8 object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#004f2c] to-[#13AA70] flex items-center justify-center text-white font-bold text-lg shadow-sm">
                A
              </div>
              <span className="font-bold text-xl tracking-tight text-[#191c1e]">
                Atherminds
              </span>
            </div>
          )}
        </Link>

        {/* Aligned Desktop Nav Links (Home, Services, Methodology, Case Studies, Company) */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-on-surface hover:text-[#0a5bbe] transition-colors duration-200 font-semibold text-xs tracking-wider uppercase"
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 transition-colors duration-200 font-semibold text-xs tracking-wider uppercase py-2 bg-transparent border-0 cursor-pointer focus:outline-none ${
                pathname?.startsWith('/services')
                  ? 'text-[#004f2c]'
                  : 'text-on-surface hover:text-[#0a5bbe]'
              }`}
            >
              <span>Services</span>
              <span className="material-symbols-outlined text-base">expand_more</span>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 pt-2 w-72 z-50">
                <div className="bg-white/95 backdrop-blur-xl rounded-xl border border-black/10 shadow-2xl p-2 flex flex-col gap-1">
                  {serviceLinks.map((srv) => {
                    const href = `/services/${srv.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={srv.slug}
                        href={href}
                        onClick={() => setServicesOpen(false)}
                        className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#0371D6]/10 text-[#0371D6]'
                            : 'text-on-surface hover:bg-slate-100'
                        }`}
                      >
                        {srv.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/methodology"
            className={`transition-colors duration-200 font-semibold text-xs tracking-wider uppercase ${
              pathname === '/methodology' ? 'text-[#004f2c]' : 'text-on-surface hover:text-[#0a5bbe]'
            }`}
          >
            Methodology
          </Link>

          <Link
            href="/case-studies"
            className={`transition-colors duration-200 font-semibold text-xs tracking-wider uppercase ${
              pathname === '/case-studies' ? 'text-[#004f2c]' : 'text-on-surface hover:text-[#0a5bbe]'
            }`}
          >
            Case Studies
          </Link>

          <Link
            href="/company"
            className={`transition-colors duration-200 font-semibold text-xs tracking-wider uppercase ${
              pathname === '/company' ? 'text-[#004f2c]' : 'text-on-surface hover:text-[#0a5bbe]'
            }`}
          >
            Company
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            onClick={(e) => {
              if (pathname === '/contact') {
                e.preventDefault();
                scrollToContact();
              }
            }}
            className="bg-[#0371D6] hover:bg-[#0a5bbe] text-white px-5 py-2.5 rounded font-medium text-xs tracking-wide transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            Contact Engineering
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-on-surface p-2 rounded-lg hover:bg-black/5 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-black/5 bg-white/95 backdrop-blur-xl px-6 py-6 flex flex-col gap-3 shadow-xl">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface font-semibold text-sm tracking-wider uppercase py-2 border-b border-black/5"
          >
            Home
          </Link>
          <span className="text-[#004f2c] font-bold text-sm tracking-wider uppercase py-2 border-b border-black/5">
            Services
          </span>
          {serviceLinks.map((srv) => (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium py-1.5 pl-3 border-b border-black/5 ${
                pathname === `/services/${srv.slug}` ? 'text-[#0371D6] font-bold' : 'text-on-surface-variant'
              }`}
            >
              {srv.label}
            </Link>
          ))}
          <Link
            href="/methodology"
            onClick={() => setMobileMenuOpen(false)}
            className={`font-semibold text-sm tracking-wider uppercase py-2 border-b border-black/5 ${
              pathname === '/methodology' ? 'text-[#004f2c]' : 'text-on-surface'
            }`}
          >
            Methodology
          </Link>
          <Link
            href="/case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className={`font-semibold text-sm tracking-wider uppercase py-2 border-b border-black/5 ${
              pathname === '/case-studies' ? 'text-[#004f2c]' : 'text-on-surface'
            }`}
          >
            Case Studies
          </Link>
          <Link
            href="/company"
            onClick={() => setMobileMenuOpen(false)}
            className={`font-semibold text-sm tracking-wider uppercase py-2 border-b border-black/5 ${
              pathname === '/company' ? 'text-[#004f2c]' : 'text-on-surface'
            }`}
          >
            Company
          </Link>
          <Link
            href="/contact"
            onClick={(e) => {
              setMobileMenuOpen(false);
              if (pathname === '/contact') {
                e.preventDefault();
                scrollToContact();
              }
            }}
            className="bg-[#0371D6] text-white w-full py-3 rounded font-semibold text-sm tracking-wide text-center mt-2 shadow-md cursor-pointer block"
          >
            Contact Engineering
          </Link>
        </div>
      )}
    </nav>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ServiceFooter() {
  const [imgError, setImgError] = useState(false);

  return (
    <footer id="company" className="glass-nav border-t border-black/10 w-full py-12 px-4 md:px-12 relative z-10 bg-white m-0 mb-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 max-w-[1280px] mx-auto">
        {/* Brand & Mission */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 self-start">
            {!imgError ? (
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcnxSVoC44oyuujafpxXAJDjY1kgQXVGokpZS3QDxE14yGVMBd_gQnvhsQ6iM71MaZteiRYFv7qq4qvef19Dno3gRzbQPIxgw3Z23_leM9LJUizOlg6TO1wDpaL4E-2ah73NWTnE9nO_1ajEF8Yjb61vpLhmZV7Q5DpmwjarSEYy2CdWrIOmFhAoGPTnoRoZVKL_GsF3OFmZI7mpCIv9WZr4e_ubvr4B2xtHX6CQvJwL50w2NjUP8K_jJzbacpDz9gWZ8"
                alt="Atherminds Logo"
                className="h-8 object-contain self-start"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-ink to-sage-deep flex items-center justify-center text-white font-bold text-lg">
                  A
                </div>
                <span className="font-bold text-xl tracking-tight text-ink">
                  Atherminds
                </span>
              </div>
            )}
          </Link>

          <p className="text-slate-ink text-sm md:text-base max-w-sm mt-1 font-medium leading-relaxed">
            Precision in Infrastructure. We build the silent engines that power modern enterprise intelligence.
          </p>

          <p className="text-xs uppercase font-semibold text-black/50 mt-4 tracking-wider">
            © 2024 Atherminds Engineering. All rights reserved.
          </p>
        </div>

        {/* Expertise Services Column */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-xs uppercase tracking-wider text-ink mb-2 font-bold">
            Expertise
          </h4>
          <Link
            href="/services/custom-software-development"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Custom Software Development
          </Link>
          <Link
            href="/services/web-applications"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Web Applications
          </Link>
          <Link
            href="/services/mobile-app-development"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Mobile App Development
          </Link>
          <Link
            href="/services/product-engineering"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Product Engineering
          </Link>
          <Link
            href="/services/cloud-solutions"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Cloud Solutions
          </Link>
          <Link
            href="/services/api-integration-automation"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            API Integration &amp; Automation
          </Link>
          <Link
            href="/services/erpnext-implementation"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            ERPNext Implementation
          </Link>
        </div>

        {/* Company Column */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-xs uppercase tracking-wider text-ink mb-2 font-bold">
            Company
          </h4>
          <Link
            href="/"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Home
          </Link>
          <Link
            href="/methodology"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Methodology
          </Link>
          <Link
            href="/case-studies"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Case Studies
          </Link>
          <Link
            href="/#architecture"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Architecture
          </Link>
          <Link
            href="/company"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            About Company
          </Link>
          <Link
            href="/contact"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Contact Engineering
          </Link>
          <Link
            href="/privacy"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-slate-ink hover:text-sage-deep transition-colors font-medium"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';

const CASE_STUDIES = [
  {
    id: 'erpnext',
    num: '01',
    category: 'Business Operations & ERP',
    shortTitle: 'ERPNext Implementation',
    title: 'ERPNext Implementation for Unified Business Operations',
    icon: 'inventory_2',
    gradient: 'from-[#004f2c] to-[#13AA70]',
    beforeLabel: 'Scattered Sheets & Delays',
    afterLabel: 'One Live ERPNext Workspace',
    problem:
      'Sales quotes, warehouse stock, supplier purchases, and GST bills lived across disconnected spreadsheets—forcing owners to wait until evening to see true stock or profit.',
    solution:
      'Configured a clean ERPNext workspace covering quotations, purchase orders, multi-branch stock, HR, and GST billing in one browser tab—hosted in the client’s own cloud with zero per-seat SaaS rent.',
    impact: 'Live multi-branch stock & GST billing with ₹0 per-user monthly license fees.',
    marketingAngle: 'Built to support fast order fulfillment and digital growth without software bottlenecks.',
    ctaLabel: 'Explore ERPNext Implementation',
    href: '/services/erpnext-implementation',
  },
  {
    id: 'tally-sync',
    num: '02',
    category: 'Accounting & Automation',
    shortTitle: 'Tally ERP Sync',
    title: 'Tally ERP Sync & Automated Billing Bridge',
    icon: 'sync_alt',
    gradient: 'from-[#0a5bbe] to-[#0371D6]',
    beforeLabel: 'Manual Evening Re-Typing',
    afterLabel: 'Automatic Two-Way Sync',
    problem:
      'Accounts staff spent hours every day manually re-typing online store orders, branch invoices, and customer receipts into Tally—causing human errors and GST mismatches.',
    solution:
      'Engineered an automatic two-way sync connecting web portals and billing tools straight to Tally ERP so vouchers, stock quantities, and customer ledgers update automatically.',
    impact: 'Eliminated hours of daily double entry and kept online inventory aligned with Tally 24/7.',
    marketingAngle: 'Lets e-commerce and ad campaigns scale order volume without overwhelming the accounts team.',
    ctaLabel: 'See API & Tally Integration',
    href: '/services/api-integration-automation',
  },
  {
    id: 'curriculum-ai',
    num: '03',
    category: 'Education & AI Workflow',
    shortTitle: 'Curriculum & Lesson Planner with AI',
    title: 'Curriculum & Lesson Planner with AI',
    icon: 'auto_stories',
    gradient: 'from-[#004f2c] to-[#0a5bbe]',
    beforeLabel: 'Weekend Manual Formatting',
    afterLabel: 'Structured Plans in Minutes',
    problem:
      'Educators and training coordinators lost entire weekends structuring syllabus outlines, weekly teaching calendars, and lesson objectives across messy documents.',
    solution:
      'Built a simple AI planning workspace where teachers enter a subject or syllabus outline and instantly generate organized weekly lesson plans, topics, and classroom schedules.',
    impact: 'Turned hours of repetitive lesson formatting into a 5-minute guided workflow.',
    marketingAngle: 'Created a standout digital flagship product that helps attract institutions through organic search.',
    ctaLabel: 'Discuss a Custom AI Tool',
    href: '/contact',
  },
  {
    id: 'lead-dashboard',
    num: '04',
    category: 'Sales, SEO & Marketing CRM',
    shortTitle: 'Lead Follow-Up Dashboard',
    title: 'Lead Follow-Up Dashboard (HubSpot Alternative)',
    icon: 'trending_up',
    gradient: 'from-[#0a5bbe] to-[#13AA70]',
    beforeLabel: 'Lost Leads & High HubSpot Bills',
    afterLabel: 'Tracked SEO & Ad Pipeline',
    problem:
      'Inquiries arriving from SEO landing pages, Google Ads, and WhatsApp were getting missed in spreadsheets—while off-the-shelf CRMs like HubSpot grew expensive per seat.',
    solution:
      'Built a fast custom CRM dashboard that captures every form and ad inquiry automatically, tags the exact SEO page or campaign source, assigns a rep, and tracks every follow-up deadline.',
    impact: 'Zero missed sales inquiries and clear visibility into which SEO pages and ads close real deals.',
    marketingAngle: 'Directly connects website SEO and digital marketing spend to closed revenue.',
    ctaLabel: 'Build Your Sales Dashboard',
    href: '/services/web-applications',
  },
  {
    id: 'ecommerce',
    num: '05',
    category: 'Online Storefront & SEO',
    shortTitle: 'SEO-Ready E-Commerce',
    title: 'SEO-Ready E-Commerce Storefront',
    icon: 'shopping_bag',
    gradient: 'from-[#0f1b33] to-[#0a5bbe]',
    beforeLabel: 'Slow Store & Poor Google Rank',
    afterLabel: 'Fast Search-Ready Checkout',
    problem:
      'Slow template storefronts struggled to rank on Google, lost mobile buyers during checkout, and accidentally sold out-of-stock items from offline branches.',
    solution:
      'Built a high-speed online store structured for Google SEO and paid ad landing pages—featuring clean category URLs, instant product search, mobile checkout, and live warehouse stock sync.',
    impact: 'Higher organic search visibility, faster mobile conversions, and accurate online-offline stock.',
    marketingAngle: 'Engineered from the ground up for technical SEO, ad conversion tracking, and repeat buyers.',
    ctaLabel: 'Launch an E-Commerce Platform',
    href: '/services/web-applications',
  },
];

function BeforeAfterDiagram({ item }) {
  return (
    <svg viewBox="0 0 460 110" className="w-full h-auto" fill="none">
      {/* Curved Bridge Path */}
      <path
        d="M 88 55 C 175 12, 285 98, 372 55"
        stroke="url(#caseFlowGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <defs>
        <linearGradient id="caseFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#0a5bbe" />
          <stop offset="100%" stopColor="#13AA70" />
        </linearGradient>
      </defs>

      {/* Before Node */}
      <circle cx="88" cy="55" r="14" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      <text x="88" y="59" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">
        ✕
      </text>
      <text x="88" y="92" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">
        {item.beforeLabel}
      </text>

      {/* Center Pulse */}
      <circle cx="230" cy="55" r="18" fill="#eef5fc" stroke="#0a5bbe" strokeWidth="2" />
      <text x="230" y="59" textAnchor="middle" fill="#0a5bbe" fontSize="10" fontWeight="bold" fontFamily="monospace">
        {item.num}
      </text>

      {/* After Node */}
      <circle cx="372" cy="55" r="16" fill="#ebf7f2" stroke="#13AA70" strokeWidth="2.5" />
      <text x="372" y="60" textAnchor="middle" fill="#004f2c" fontSize="12" fontWeight="bold">
        ✓
      </text>
      <text x="372" y="92" textAnchor="middle" fill="#004f2c" fontSize="11" fontWeight="700">
        {item.afterLabel}
      </text>
    </svg>
  );
}

export default function CaseStudiesPageBody() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CASE_STUDIES[activeIdx] || CASE_STUDIES[0];

  return (
    <>
      {/* SECTION 1: INTERACTIVE PROJECT DOSSIER STAGE (CRISP STUDIO WHITE, ZERO BOXES) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-white relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT (5 cols): Open Project Selector Rail */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#004f2c]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#13AA70]" />
                <span>Select a Project</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1b33] tracking-tight">
                Five Real Systems Built for Business &amp; Growth
              </h2>
            </div>

            <div className="space-y-2.5 pt-2">
              {CASE_STUDIES.map((cs, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isSelected}
                    style={{ outline: 'none', boxShadow: isSelected ? undefined : 'none' }}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl sm:rounded-[9999px] cursor-pointer transition-all duration-300 flex items-center justify-between gap-4 border-0 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 ${
                      isSelected
                        ? `bg-gradient-to-r ${cs.gradient} text-white shadow-[0_16px_38px_-12px_rgba(10,91,190,0.4)]`
                        : 'bg-[#f4f7fb] hover:bg-[#e8f0fa] text-[#0f1b33]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-[9999px] flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#0a5bbe]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-lg">{cs.icon}</span>
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isSelected ? 'text-[#9df5ba]' : 'text-slate-500'
                          }`}
                        >
                          {cs.num} · {cs.category}
                        </span>
                        <span className="block text-sm sm:text-base font-extrabold truncate">
                          {cs.shortTitle}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`material-symbols-outlined text-base shrink-0 transition-transform ${
                        isSelected ? 'text-white translate-x-0.5' : 'text-slate-400'
                      }`}
                    >
                      arrow_forward
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT (7 cols): Open Storyboard Stage */}
          <div className="lg:col-span-7 space-y-7 pt-2">
            {/* Stage Header + Cycle Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={`w-11 h-11 rounded-[9999px] bg-gradient-to-br ${active.gradient} text-white flex items-center justify-center shadow-md`}
                >
                  <span className="material-symbols-outlined text-xl">{active.icon}</span>
                </span>
                <div>
                  <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#0a5bbe]">
                    Case Study {active.num} · {active.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f1b33] tracking-tight">
                    {active.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous case study"
                  onClick={() =>
                    setActiveIdx((prev) => (prev === 0 ? CASE_STUDIES.length - 1 : prev - 1))
                  }
                  style={{ outline: 'none' }}
                  className="w-9 h-9 rounded-[9999px] bg-[#f1f5fb] hover:bg-[#0f1b33] text-[#0f1b33] hover:text-white flex items-center justify-center cursor-pointer transition-colors border-0 outline-none"
                >
                  <span className="material-symbols-outlined text-base">arrow_back</span>
                </button>
                <button
                  type="button"
                  aria-label="Next case study"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % CASE_STUDIES.length)}
                  style={{ outline: 'none' }}
                  className="w-9 h-9 rounded-[9999px] bg-[#f1f5fb] hover:bg-[#0f1b33] text-[#0f1b33] hover:text-white flex items-center justify-center cursor-pointer transition-colors border-0 outline-none"
                >
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Curved Before -> After SVG Diagram */}
            <div className="py-2">
              <BeforeAfterDiagram item={active} />
            </div>

            {/* Open Plain-English Breakdown */}
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                <strong className="text-[#0f1b33]">What wasn&apos;t working:</strong> {active.problem}
              </p>
              <p>
                <strong className="text-[#0f1b33]">What we built:</strong> {active.solution}
              </p>
            </div>

            {/* Floating Impact & SEO/Marketing Pills */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <div className="flex-1 px-5 py-3.5 rounded-2xl sm:rounded-[9999px] bg-[#ebf7f2] text-xs sm:text-sm font-semibold text-[#004f2c] flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-[#13AA70] shrink-0">
                  check_circle
                </span>
                <span>{active.impact}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#0a5bbe] flex items-center gap-2">
              <span className="material-symbols-outlined text-base">campaign</span>
              <span>{active.marketingAngle}</span>
            </p>

            <div className="pt-2">
              <Link
                href={active.href}
                className={`px-7 py-3.5 rounded-[9999px] bg-gradient-to-r ${active.gradient} text-white font-bold text-xs sm:text-sm shadow-md hover:opacity-95 transition-all inline-flex items-center gap-2`}
              >
                <span>{active.ctaLabel}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ALL 5 PROJECTS AT A GLANCE — DEEP TEAL-OCEAN STAGGERED STREAM (ZERO BOXES) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#033249] via-[#064a63] to-[#0b5c4b] text-white relative overflow-hidden">
        <svg
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 top-16 w-full h-56 pointer-events-none opacity-25"
          preserveAspectRatio="none"
          viewBox="0 0 1440 220"
        >
          <path
            d="M-40,160 C280,20 620,200 960,70 C1200,-10 1350,120 1500,45"
            fill="none"
            stroke="#9df5ba"
            strokeWidth="2"
          />
        </svg>

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9df5ba]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#9df5ba] animate-pulse" />
                <span>Portfolio Overview</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Built for Daily Operations, Search Rankings &amp; Lead Conversion
              </h2>
            </div>

            <Link
              href="/contact"
              className="self-start px-6 py-3 rounded-[9999px] bg-[#9df5ba] hover:bg-white text-[#00210f] text-xs font-bold transition-all"
            >
              Discuss Your Project →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-7 pt-2">
            {CASE_STUDIES.map((cs, idx) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{ outline: 'none', boxShadow: 'none' }}
                className={`text-left space-y-4 cursor-pointer group border-0 bg-transparent p-0 outline-none focus:outline-none ${
                  idx % 2 === 1 ? 'lg:translate-y-4' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-11 h-11 rounded-[9999px] flex items-center justify-center shrink-0 transition-all ${
                      activeIdx === idx
                        ? 'bg-[#9df5ba] text-[#00210f] scale-110'
                        : 'bg-white/15 text-white group-hover:bg-white/25'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">{cs.icon}</span>
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#9df5ba]">{cs.num}</span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#9df5ba] transition-colors leading-snug">
                  {cs.shortTitle}
                </h3>

                <p className="text-xs text-slate-200 leading-relaxed">{cs.impact}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CONVERSION HORIZON */}
      <section
        id="final-cta"
        className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#d8f1e5] via-[#eef6fc] to-[#ffffff]"
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#004f2c] block">
            Start Building
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f1b33] tracking-tight">
            Need ERPNext, Tally sync, AI planning, a CRM dashboard, or an SEO storefront?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Share what your team wants to simplify or grow—our engineering leads will map out a clear, practical build plan.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-[9999px] bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60] hover:from-[#0f1b33] hover:to-[#0a5bbe] text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Contact Engineering</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <Link
              href="/methodology"
              className="px-6 py-3.5 rounded-[9999px] bg-white hover:bg-slate-100 text-[#0f1b33] shadow-xs font-bold text-sm transition-all"
            >
              See How We Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

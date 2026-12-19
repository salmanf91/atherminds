'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';
import WhyUpgradePencilSketch from '@/components/services/WhyUpgradePencilSketch';

const PROVIDED_PILLARS = {
  'Core Software': {
    title: 'Tailor-Made Business Systems',
    footer: 'Designed cleanly around your daily work—never forced templates',
    deliverables: [
      {
        num: '01',
        title: 'Easy Daily Dashboards',
        desc: 'Clean screens built around how your staff actually works every day.',
        badge: 'Included',
      },
      {
        num: '02',
        title: 'Role-Based Staff Access',
        desc: 'Owners, managers, and team members only see the tools meant for them.',
        badge: 'Full Control',
      },
      {
        num: '03',
        title: 'Automated Billing & Approvals',
        desc: 'Replace scattered spreadsheets, paper registers, and disconnected manual tools.',
        badge: 'Zero Delays',
      },
    ],
  },
  Integrations: {
    title: 'Connects With Your Existing Tools',
    footer: 'Works seamlessly with your ERP, accounting, payment gateways & CRM',
    deliverables: [
      {
        num: '01',
        title: 'ERP & Accounting Two-Way Sync',
        desc: 'Keep your financial records, tax invoices, and inventory updated automatically.',
        badge: 'Automatic',
      },
      {
        num: '02',
        title: '1-Click Quotes, Bills & Reports',
        desc: 'Generate ready-to-share customer PDFs and owner summaries in seconds.',
        badge: 'Instant PDF',
      },
      {
        num: '03',
        title: 'WhatsApp, SMS & Email Alerts',
        desc: 'Send automatic payment reminders and order updates without manual follow-up.',
        badge: '24/7 Alerts',
      },
    ],
  },
  Ownership: {
    title: '100% Owned by Your Company',
    footer: 'Full source code, clean handover & dedicated post-launch support',
    deliverables: [
      {
        num: '01',
        title: 'Zero Per-User Monthly Rent',
        desc: 'Add 10 or 500 staff logins without paying extra per-seat license fees.',
        badge: '100% Yours',
      },
      {
        num: '02',
        title: 'Live Staff Training & Handover',
        desc: 'Guided onboarding so non-technical employees feel comfortable from day one.',
        badge: 'Guided Setup',
      },
      {
        num: '03',
        title: 'Built to Grow With Your Business',
        desc: 'Add new branches, departments, and custom workflows whenever you expand.',
        badge: 'Scalable',
      },
    ],
  },
};

const SWITCH_GUARANTEES = [
  {
    step: '01',
    icon: 'upload_file',
    title: 'Safe Data Import Without Stopping Work',
    desc: 'Keep running billing and daily operations normally while we move and verify your existing files, customer lists, and legacy records.',
    badge: 'Zero Downtime',
    accent: 'from-[#0a5bbe] to-[#163a75]',
  },
  {
    step: '02',
    icon: 'groups',
    title: 'Hands-On Staff Training in Plain English',
    desc: 'No confusing technical manuals. We train your team live and leave quick 2-minute screen guides so even non-tech staff feel confident.',
    badge: 'Easy Adoption',
    accent: 'from-[#0d8a60] to-[#085c40]',
  },
  {
    step: '03',
    icon: 'verified_user',
    title: 'Full Handover & Dedicated Post-Launch Care',
    desc: 'You get full ownership of the code, automatic daily cloud backups, and a dedicated engineer ready whenever you want to add new features.',
    badge: 'Guaranteed Support',
    accent: 'from-[#162442] to-[#0a5bbe]',
  },
];

export default function CustomSoftwareBody() {
  const [activeTab, setActiveTab] = useState('Core Software');
  const current = PROVIDED_PILLARS[activeTab];

  return (
    <>
      {/* BAND 1: OPEN DELIVERABLES RAIL (LHS) + STEP-BY-STEP VIDEO STAGE (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LHS (7 cols): Unboxed Editorial Deliverables */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  What We Build &amp; Provide
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  {current.title}
                </h2>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                {Object.keys(PROVIDED_PILLARS).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`pb-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer border-b-2 ${
                        isActive
                          ? 'text-[#0a5bbe] border-[#0a5bbe]'
                          : 'text-slate-500 border-transparent hover:text-[#0f1b33]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-slate-200/80 my-auto">
              {current.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="py-5 pl-4 border-l-2 border-transparent hover:border-[#0a5bbe] transition-all flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-xl font-mono font-extrabold text-[#0a5bbe]/70 group-hover:text-[#0a5bbe] transition-colors pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-[#0f1b33] group-hover:text-[#0a5bbe] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#e9f7f2] text-[11px] font-mono font-bold text-[#0c5d43] shrink-0 mt-1">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-xs font-mono text-slate-500 pt-2">
              <span className="w-2 h-2 rounded-full bg-[#0d8a60] shrink-0" />
              <span>{current.footer}</span>
            </div>
          </div>

          {/* RHS (5 cols): Self-Explaining Step-by-Step Guide Video */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="custom-software-development" />
          </div>
        </div>
      </section>

      {/* BAND 2: WHY UPGRADE — STAGGERED PENCIL SKETCH CAPSULES */}
      <WhyUpgradePencilSketch />

      {/* BAND 3: SMOOTH ZERO-DISRUPTION TRANSITION PROMISE (ZERO BOXES) */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Zero-Disruption Switch
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Switch Without Stopping Daily Work
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Changing software shouldn&apos;t slow down billing, staff, or customers—here is how we keep every rollout calm and safe.
              </p>
            </div>

            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-[#162442] text-[#0a5bbe] hover:text-white border border-[#0a5bbe]/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Real Client Work</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          {/* Open 3-Milestone Flow Connected by Horizon Line */}
          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-10 right-10 h-px border-t-2 border-dashed border-[#0a5bbe]/20 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10">
              {SWITCH_GUARANTEES.map((item) => (
                <div key={item.step} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-[0_12px_28px_-8px_rgba(15,27,51,0.28)] shrink-0`}
                    >
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold text-[#0a5bbe] block">
                        STEP {item.step}
                      </span>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#e9f7f2] text-[10px] font-mono font-bold text-[#0c5d43] mt-0.5">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-[#0f1b33] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

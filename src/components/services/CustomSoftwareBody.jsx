'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProcessExplainer from '@/components/ProcessExplainer';
import WhyUpgrade from '@/components/services/WhyUpgrade';
import Icon from '@/components/Icon';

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
    accent: 'from-cobalt to-ink',
  },
  {
    step: '02',
    icon: 'groups',
    title: 'Hands-On Staff Training in Plain English',
    desc: 'No confusing technical manuals. We train your team live and leave quick 2-minute screen guides so even non-tech staff feel confident.',
    badge: 'Easy Adoption',
    accent: 'from-sage-deep to-night',
  },
  {
    step: '03',
    icon: 'verified_user',
    title: 'Full Handover & Dedicated Post-Launch Care',
    desc: 'You get full ownership of the code, automatic daily cloud backups, and a dedicated engineer ready whenever you want to add new features.',
    badge: 'Guaranteed Support',
    accent: 'from-ink to-cobalt',
  },
];

export default function CustomSoftwareBody() {
  const [activeTab, setActiveTab] = useState('Core Software');
  const current = PROVIDED_PILLARS[activeTab];

  return (
    <>
      {/* Deliverables overview and 4-step guide */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-white to-paper">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Custom software deliverables */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                  What We Build &amp; Provide
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight mt-1">
                  {current.title}
                </h2>
              </div>

              <div className="inline-flex flex-wrap p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start shrink-0">
                {Object.keys(PROVIDED_PILLARS).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-cobalt text-white shadow-xs'
                          : 'text-slate-600 hover:text-ink'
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
                  className="py-5 pl-4 border-l-2 border-transparent hover:border-cobalt transition-all flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-xl font-mono font-extrabold text-cobalt/70 group-hover:text-cobalt transition-colors pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-ink group-hover:text-cobalt transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-sage-mist text-[11px] font-mono font-bold text-sage-deep shrink-0 mt-1">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-xs font-mono text-slate-500 pt-2">
              <span className="w-2 h-2 rounded-full bg-sage-deep shrink-0" />
              <span>{current.footer}</span>
            </div>
          </div>

          {/* 4-step interactive explainer */}
          <div className="lg:col-span-5">
            <ProcessExplainer serviceSlug="custom-software-development" />
          </div>
        </div>
      </section>

      {/* Spreadsheet vs custom software comparison */}
      <WhyUpgrade />

      {/* Parallel rollout milestones */}
      <section
        id="how-we-build"
        className="py-16 md:py-22 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-mist via-paper to-paper relative overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                Zero-Disruption Switch
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Switch Without Stopping Daily Work
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Changing software shouldn&apos;t slow down billing, staff, or customers—here is how we keep every rollout calm and safe.
              </p>
            </div>

            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-ink text-cobalt hover:text-white border border-cobalt/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Real Client Work</span>
              <Icon name="arrow_forward" className="text-base" />
            </Link>
          </div>

          {/* Three-stage transition milestones */}
          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-10 right-10 h-px border-t-2 border-dashed border-cobalt/20 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10">
              {SWITCH_GUARANTEES.map((item) => (
                <div key={item.step} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-[0_12px_28px_-8px_rgba(15,27,51,0.28)] shrink-0`}
                    >
                      <Icon name={item.icon} className="text-2xl" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold text-cobalt block">
                        STEP {item.step}
                      </span>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-mist text-[10px] font-mono font-bold text-sage-deep mt-0.5">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-ink leading-snug">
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

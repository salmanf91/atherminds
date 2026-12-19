'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const ERPNEXT_MODULES = {
  'Sales & Billing': {
    title: 'Quotes, Sales Orders & GST Invoices in Seconds',
    subtitle: 'Track every inquiry from lead to payment without switching between spreadsheets and billing software.',
    badge: 'Faster Sales',
    items: [
      {
        num: '01',
        title: '1-Click Quotations, Orders & Branded GST PDFs',
        desc: 'Generate clean tax invoices with e-way bills, price lists, and automatic customer credit checks.',
        tag: 'GST Ready',
      },
      {
        num: '02',
        title: 'Lead Follow-Ups & Approval Rules Built In',
        desc: 'Flag special discount approvals and overdue customer reminders automatically before orders dispatch.',
        tag: 'Zero Leaks',
      },
      {
        num: '03',
        title: 'Live Pending Orders & Profit Visibility',
        desc: 'Know which customer orders are packed, billed, or awaiting payment in one glance.',
        tag: 'Live View',
      },
    ],
  },
  'Stock & Buying': {
    title: 'Real-Time Warehouse Stock & Smart Reordering',
    subtitle: 'Stop losing money to stockouts, dead inventory, or untracked branch transfers.',
    badge: 'Live Inventory',
    items: [
      {
        num: '01',
        title: 'Multi-Warehouse & Batch / Serial Tracking',
        desc: 'Monitor exact stock quantities across head office, factories, and regional branches in real time.',
        tag: 'Multi-Branch',
      },
      {
        num: '02',
        title: 'Automatic Reorder Alerts & Supplier Quotes',
        desc: 'Trigger purchase requests automatically when critical raw materials or fast-moving items run low.',
        tag: 'Smart Buying',
      },
      {
        num: '03',
        title: 'Manufacturing BOM & Job Costing',
        desc: 'Track raw material consumption, assembly costs, and finished goods output cleanly.',
        tag: 'Production',
      },
    ],
  },
  'Accounts & Sync': {
    title: 'Clean Ledgers + Tally & Website Integration',
    subtitle: 'Keep your finance team happy with automated entries, bank reconciliation, and optional Tally sync.',
    badge: 'Audit Ready',
    items: [
      {
        num: '01',
        title: 'Automated Receivables, Payables & GST Returns',
        desc: 'Every sales invoice and purchase bill posts straight into your general ledger with zero double entry.',
        tag: 'Auto Ledger',
      },
      {
        num: '02',
        title: 'Two-Way Tally ERP & E-Commerce Bridge',
        desc: 'Sync web orders, stock items, and vouchers smoothly with Tally or your existing online store.',
        tag: 'Tally + Web',
      },
      {
        num: '03',
        title: 'Daily Owner Summary on Phone or Laptop',
        desc: 'Check today’s cash flow, collections, expenses, and branch sales anytime—no waiting till evening.',
        tag: 'Owner View',
      },
    ],
  },
};

const ERPNEXT_ADVANTAGES = [
  {
    id: 'rent',
    num: '01',
    tag: 'Zero Seat Fees',
    title: 'Add 10 or 200 Staff — Pay ₹0 Per User',
    desc: 'Unlike costly SaaS ERPs that charge per login every month, ERPNext is open-source and runs in your own cloud account.',
    replaces: 'Replaces: Rising monthly SaaS bills for every new employee',
  },
  {
    id: 'custom',
    num: '02',
    tag: 'Built Around You',
    title: 'Custom Screens, Approvals & Print Formats',
    desc: 'We tailor ERPNext forms, GST invoice layouts, and role views so non-tech staff only see what they need.',
    replaces: 'Replaces: Bending your business around rigid ERP templates',
  },
  {
    id: 'sync',
    num: '03',
    tag: 'Connected Hub',
    title: 'Syncs Cleanly With Tally, Web & CRM',
    desc: 'Connect online orders, lead follow-up dashboards, and Tally accounting so data flows automatically without re-typing.',
    replaces: 'Replaces: Re-typing web orders and bills across 4 tools',
  },
];

const ROLLOUT_STAGES = [
  {
    step: '01',
    timing: 'Weeks 1–2',
    title: 'Map Workflows & Clean Master Data',
    detail: 'We review how sales, stock, purchasing, and accounts work today—then import your item list, customers, and opening balances cleanly.',
  },
  {
    step: '02',
    timing: 'Weeks 3–6',
    title: 'Configure Modules, Custom Prints & Sync',
    detail: 'We set up ERPNext modules, branded GST formats, custom approvals, and Tally/e-commerce sync with weekly live test links every Friday.',
  },
  {
    step: '03',
    timing: 'Go-Live & Care',
    title: 'Role-Based Training & Ongoing Support',
    detail: 'Live hands-on onboarding plus short 2-minute training videos so every employee adopts the system comfortably from day one.',
  },
];

function ErpNextSketch({ id }) {
  if (id === 'rent') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(13, 138, 96, 0.09)" />
        <circle cx="48" cy="38" r="20" stroke="#004f2c" strokeWidth="2" fill="#ffffff" />
        <text x="48" y="43" textAnchor="middle" fill="#004f2c" fontSize="13" fontWeight="bold">
          ₹0
        </text>
        <path d="M68 24 L86 16" stroke="#0d8a60" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (id === 'custom') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
        <rect x="20" y="18" width="68" height="42" rx="6" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
        <path d="M30 31 H78 M30 41 H64 M30 50 H52" stroke="#0d8a60" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
      <rect x="16" y="26" width="26" height="24" rx="5" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
      <rect x="68" y="26" width="26" height="24" rx="5" stroke="#0d8a60" strokeWidth="2" fill="#ffffff" />
      <path d="M44 34 L66 34 M66 42 L44 42" stroke="#0a5bbe" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function ErpNextBody() {
  const [activeTab, setActiveTab] = useState('Sales & Billing');
  const current = ERPNEXT_MODULES[activeTab];

  return (
    <>
      {/* BAND 1: INTERACTIVE MODULE EXPLORER (LHS) + 4-STEP ZOOZOO GUIDE (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LHS (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  Inside ERPNext
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  {current.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{current.subtitle}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                {Object.keys(ERPNEXT_MODULES).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`pb-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer border-b-2 whitespace-nowrap ${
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
              {current.items.map((item) => (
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
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0d8a60]" />
                <span>Hosted in your own cloud • 100% data ownership</span>
              </div>
              <span className="font-bold text-[#0c5d43]">{current.badge}</span>
            </div>
          </div>

          {/* RHS (5 cols): 4-Step Animated Guide */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="erpnext-implementation" />
          </div>
        </div>
      </section>

      {/* BAND 2 (WARM VELLUM DRAFTING CANVAS): ZERO BOXES */}
      <section
        className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-[#faf8f5] border-y border-[#e7e2da] relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/80 via-[#faf8f5]/35 to-[#faf8f5]/80 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Why Businesses Choose ERPNext
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Full Enterprise Control Without Per-Seat Rent
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[#8a4b1f]">
                Sheets + Seat Rent
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43]">
                1 Owned ERPNext Hub
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2dcd2] border-t border-[#e2dcd2] pt-8">
            {ERPNEXT_ADVANTAGES.map((item, idx) => (
              <div
                key={item.id}
                className={`py-5 lg:py-0 ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 2 ? 'lg:pr-8' : ''} flex flex-col justify-between gap-4`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43] bg-[#ebf7f2] border border-[#b7e4d3] px-2.5 py-0.5 rounded-full">
                      {item.num} • {item.tag}
                    </span>
                    <h3 className="text-lg font-bold text-[#0f1b33] mt-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <ErpNextSketch id={item.id} />
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>

                <p className="text-[11px] font-mono font-semibold text-[#8a4b1f] pt-2 border-t border-[#e7e2da]">
                  {item.replaces}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3 (COOL MIST): ZERO-DISRUPTION ERPNEXT ROLLOUT */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Calm Implementation Process
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Go Live Smoothly Without Stopping Daily Billing
              </h2>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-[#162442] text-[#0a5bbe] hover:text-white border border-[#0a5bbe]/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Case Studies</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 border-t border-[#d5dfee] pt-10">
            {ROLLOUT_STAGES.map((st) => (
              <div key={st.step} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-black font-mono text-[#0a5bbe]/35">{st.step}</span>
                  <span className="px-3 py-0.5 rounded-full bg-[#e9f7f2] text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43]">
                    {st.timing}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#0f1b33]">{st.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Icon from '@/components/Icon';

const HOME_FAQS = [
  {
    question: 'Do we own the source code and cloud account?',
    answer:
      'Yes. Custom code lives in your own Git repository and deploys directly into your AWS, Google Cloud, or server account—with zero vendor lock-in and zero per-seat licensing fees.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'After a free architecture audit call, we send a fixed milestone-based Statement of Work priced in INR (₹) for Indian teams. You approve the scope, timeline, and clickable screens before coding begins.',
  },
  {
    question: 'How long does a typical build take?',
    answer:
      'Small integrations like Tally sync typically take 2–4 weeks, focused web portals or MVPs take 6–10 weeks, and full multi-module ERPNext rollouts vary by branch count and data cleanup needs.',
  },
  {
    question: 'When should we choose ERPNext instead of per-seat SaaS?',
    answer:
      'ERPNext is ideal when you have growing sales, purchase, warehouse, HR, or GST billing teams and want one workspace without paying a higher monthly fee every time you hire someone.',
  },
  {
    question: 'Can our website, store, or billing tool sync directly with Tally?',
    answer:
      'Yes. We build two-way bridges that push orders, GST invoices, receipts, and stock updates into Tally so your accounts team stops manually re-typing daily vouchers.',
  },
  {
    question: 'How do we track progress while you build?',
    answer:
      'Every Friday we share a live preview link so you can click through real working features, request tweaks early, and avoid waiting months in the dark.',
  },
  {
    question: 'What happens to our existing Excel sheets and legacy data?',
    answer:
      'We clean, map, and migrate historical masters, customers, stock balances, and open invoices in a staging copy first, then cut over smoothly with short staff walkthrough guides.',
  },
];

export default function HomeFaq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="section-pad bg-paper text-ink border-b border-line">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <SectionHeader
            eyebrow="Common Questions"
            title="Straight answers before"
            highlight="you commit"
            description="Everything business owners ask us about code ownership, INR pricing, Tally sync, and launch timelines."
          />
        </div>

        <div className="lg:col-span-8 space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `home-faq-panel-${idx}`;
            return (
              <Card key={item.question} variant="flat" className="overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full min-h-[56px] px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-mist/50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-ink">{item.question}</span>
                  <Icon
                    name="expand_more"
                    className={`text-xl text-cobalt shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-slate-ink leading-relaxed border-t border-line/70 pt-3">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

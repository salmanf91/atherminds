'use client';

import { useState, useEffect } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { SparkMark, SparkSystemFlow } from '@/components/SparkMotif';

const SLIDES = [
  {
    eyebrow: '100% Client-Owned Software',
    titleLead: 'Custom Software & ERP',
    titleHighlight: 'Built Around Your Team.',
    description:
      'Replace disconnected spreadsheets and rigid SaaS tools with fast web portals, mobile apps, ERPNext systems, and automated Tally sync—with zero per-seat fees.',
    primaryLabel: 'Book Free Architecture Audit',
    primaryHref: '/contact',
    secondaryLabel: 'View Case Studies',
    secondaryHref: '/case-studies',
  },
  {
    eyebrow: 'Weekly Friday Live Demos',
    titleLead: 'Clear Scope. Calm',
    titleHighlight: 'Weekly Delivery.',
    description:
      'Approve clickable screen previews before coding begins, test real working updates every Friday, and launch with zero downtime.',
    primaryLabel: 'See Our Methodology',
    primaryHref: '/methodology',
    secondaryLabel: 'About Company',
    secondaryHref: '/company',
  },
  {
    eyebrow: 'SEO, CRM & Cloud Scale',
    titleLead: 'Platforms Engineered',
    titleHighlight: 'For Growth & Speed.',
    description:
      'From SEO-ready e-commerce storefronts and custom lead dashboards to resilient AWS and Google Cloud infrastructure built for 99.99% reliability.',
    primaryLabel: 'Explore Services',
    primaryHref: '#solutions',
    secondaryLabel: 'Contact Engineering',
    secondaryHref: '/contact',
  },
];

const HERO_STATS = [
  { value: '100%', label: 'Client IP Ownership' },
  { value: 'Weekly', label: 'Friday Live Demos' },
  { value: '< 24 hrs', label: 'Engineering Response' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const active = SLIDES[currentSlide] || SLIDES[0];

  return (
    <section className="section-pad relative overflow-hidden bg-ink bg-grain text-white border-b border-line-dark">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left editorial column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft px-3 py-1.5 rounded-full border border-line-dark bg-night/70">
            <SparkMark className="w-3.5 h-3.5 shrink-0" />
            <span>{active.eyebrow}</span>
          </div>

          <h1 className="type-display text-white">
            {active.titleLead}{' '}
            <span className="text-spark-gradient-dark block sm:inline">
              {active.titleHighlight}
            </span>
          </h1>

          <div className="rule-spark" aria-hidden="true" />

          <p className="type-body text-ink-muted">
            {active.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href={active.primaryHref} variant="primary" icon="arrow_forward">
              {active.primaryLabel}
            </ButtonLink>
            <ButtonLink href={active.secondaryHref} variant="ghost" icon="arrow_outward">
              {active.secondaryLabel}
            </ButtonLink>
          </div>

          {/* Slide switcher */}
          <div className="flex items-center gap-2.5 pt-3" role="tablist" aria-label="Hero highlights">
            {SLIDES.map((slide, index) => {
              const isSelected = index === currentSlide;
              return (
                <button
                  key={slide.eyebrow}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'w-8 bg-cobalt-soft'
                      : 'w-2.5 bg-white/25 hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right visual card: Spark system flow diagram */}
        <div className="lg:col-span-5">
          <Card variant="dark" className="bg-night border-line-dark p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-line-dark pb-4">
              <div className="flex items-center gap-2">
                <SparkMark className="w-4 h-4 shrink-0" />
                <span className="type-mono-label text-sage-soft">Unified Ecosystem</span>
              </div>
              <span className="text-[11px] font-mono text-ink-muted">LIVE SYNC</span>
            </div>

            <SparkSystemFlow dark className="w-full h-auto" />

            <p className="type-small text-ink-muted leading-relaxed">
              One connected architecture linking spreadsheets, Tally ledgers, ERPNext operations,
              customer web portals, and mobile field apps.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-line-dark">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <span className="block font-display text-lg sm:text-xl font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="block text-[11px] text-ink-muted leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

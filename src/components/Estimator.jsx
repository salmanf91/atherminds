'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import Icon from '@/components/Icon';

// TODO(owner): Confirm these indicative week ranges against your real delivery schedule.
const SCOPE_OPTIONS = [
  { id: 'erpnext', label: 'ERPNext Setup', minWeeks: 4, maxWeeks: 6, icon: 'inventory' },
  { id: 'tally', label: 'Tally Sync', minWeeks: 2, maxWeeks: 4, icon: 'sync_alt' },
  { id: 'webapp', label: 'Web App / Portal', minWeeks: 4, maxWeeks: 7, icon: 'language' },
  { id: 'mobile', label: 'Mobile App', minWeeks: 5, maxWeeks: 8, icon: 'smartphone' },
  { id: 'cloud', label: 'Cloud Setup', minWeeks: 1, maxWeeks: 2, icon: 'cloud_done' },
  { id: 'automation', label: 'API Automation', minWeeks: 2, maxWeeks: 3, icon: 'api' },
];

const MAX_DISPLAY_WEEKS = 20;

export default function Estimator() {
  const [selected, setSelected] = useState(['erpnext', 'tally']);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const chosen = SCOPE_OPTIONS.filter((opt) => selected.includes(opt.id));
  const rawMin = chosen.reduce((sum, opt) => sum + opt.minWeeks, 0);
  const rawMax = chosen.reduce((sum, opt) => sum + opt.maxWeeks, 0);

  // Parallel engineering tracks slightly compress multi-module timelines
  const parallelFactor = chosen.length >= 3 ? 0.78 : chosen.length === 2 ? 0.88 : 1;
  const minWeeks = Math.max(2, Math.round(rawMin * parallelFactor));
  const maxWeeks = Math.max(minWeeks + 1, Math.round(rawMax * parallelFactor));
  const barScale = Math.min(1, maxWeeks / MAX_DISPLAY_WEEKS);

  const scopeParam = encodeURIComponent(chosen.map((c) => c.label).join(', '));
  const contactHref = `/contact?scope=${scopeParam}`;

  return (
    <section id="estimator" className="section-pad bg-mist text-ink border-b border-line">
      <div className="container-page space-y-10">
        <SectionHeader
          eyebrow="Timeline Estimator"
          title="Sketch your project"
          highlight="timeline"
          description="Pick the modules you need to see an indicative planning range before we scope the exact Statement of Work together."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left toggle chips */}
          <div className="lg:col-span-7 space-y-5">
            <p className="type-mono-label text-slate-ink">Select modules (pick one or more)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SCOPE_OPTIONS.map((opt) => {
                const active = selected.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(opt.id)}
                    className={`min-h-[60px] p-4 rounded-[12px] border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      active
                        ? 'bg-cobalt border-cobalt text-white shadow-[var(--shadow-soft)]'
                        : 'bg-white border-line text-ink hover:border-cobalt/50'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        name={opt.icon}
                        className={`text-lg shrink-0 ${active ? 'text-white' : 'text-cobalt'}`}
                      />
                      <span className="text-sm font-bold truncate">{opt.label}</span>
                    </span>
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        active ? 'text-white/90' : 'text-slate-ink'
                      }`}
                    >
                      {opt.minWeeks}–{opt.maxWeeks}w
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-ink">
              Indicative planning estimate only. Exact scope, milestones, and INR pricing are
              confirmed after your architecture audit call.
            </p>
          </div>

          {/* Right live summary card */}
          <div className="lg:col-span-5">
            <Card variant="dark" className="p-6 sm:p-8 bg-ink bg-grain border-line-dark space-y-6">
              <div className="space-y-1">
                <span className="type-mono-label text-sage-soft block">Estimated Delivery Range</span>
                <p className="font-display text-4xl font-bold text-white tracking-tight">
                  {minWeeks}–{maxWeeks} weeks
                </p>
                <p className="text-xs text-ink-muted">
                  Includes clickable screen previews first and Friday live demos.
                </p>
              </div>

              {/* Transform-only scaleX timeline bar */}
              <div className="space-y-2">
                <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full w-full origin-left rounded-full transition-transform duration-300"
                    style={{
                      transform: `scaleX(${barScale})`,
                      background: 'linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)',
                    }}
                  />
                </div>
                <div className="flex justify-between font-mono text-[11px] text-ink-muted">
                  <span>Week 1</span>
                  <span>~{maxWeeks} wks</span>
                </div>
              </div>

              <div className="pt-2 border-t border-line-dark space-y-3">
                <p className="text-xs text-ink-muted">
                  Selected: <span className="text-white font-semibold">{chosen.map((c) => c.label).join(' + ')}</span>
                </p>
                <ButtonLink href={contactHref} variant="primary" icon="arrow_forward" className="w-full">
                  Get a Fixed Quote for This Scope
                </ButtonLink>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

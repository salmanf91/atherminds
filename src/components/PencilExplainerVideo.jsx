'use client';

import { useState, useEffect } from 'react';
import { EXPLAINER_CONFIGS } from '@/components/explainer/serviceExplainerData';
import ServiceExplainerScenes from '@/components/explainer/ServiceExplainerScenes';

/**
 * Self-explaining 4-step ZooZoo character animation player covering two stacked sections.
 */
export default function PencilExplainerVideo({ serviceSlug = 'api-integration-automation' }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const config = EXPLAINER_CONFIGS[serviceSlug] || EXPLAINER_CONFIGS['api-integration-automation'];
  const steps = config.steps;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[stepIdx];

  return (
    <div className="h-full flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 shadow-[0_24px_70px_-15px_rgba(3,113,214,0.18)] overflow-hidden">
      {/* Top Bar */}
      <div className="px-5 py-3 bg-[#0f172a] text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isPlaying ? 'bg-[#13AA70] animate-pulse' : 'bg-amber-400'
            }`}
          />
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-200">
            Step-by-Step Guide
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#9df5ba]">{config.badge}</span>
      </div>

      {/* ZooZoo-Style Animated Stage */}
      <div className="flex-1 p-5 md:p-6 flex flex-col justify-between relative min-h-[360px] bg-gradient-to-b from-[#0b1f3a] via-[#102d56] to-[#0b2742] text-white overflow-hidden">
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-64 h-12 rounded-full bg-white/10 blur-xl pointer-events-none" />

        {/* Step Label */}
        <div className="flex items-center justify-between gap-2 relative z-10">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-[#9df5ba] shrink-0">
            {current.tag}
          </span>
          <span className="text-xs font-bold text-white/90 text-right truncate">{current.title}</span>
        </div>

        {/* Expressive Round White Character Story SVG */}
        <div key={`${serviceSlug}-${stepIdx}`} className="my-3 flex items-center justify-center relative z-10">
          <ServiceExplainerScenes serviceSlug={serviceSlug} stepIdx={stepIdx} bubble={current.bubble} />
        </div>

        {/* Crisp Plain-English Step Caption */}
        <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-white/95 leading-relaxed font-medium relative z-10">
          {current.caption}
        </div>
      </div>

      {/* Bottom 4-Step Progress Bar & Play/Pause */}
      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'Pause step-by-step guide' : 'Play step-by-step guide'}
          className="w-8 h-8 rounded-full bg-[#0371D6] hover:bg-[#0a5bbe] text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
        >
          <span className="material-symbols-outlined text-base">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>

        <div className="flex-1 grid grid-cols-4 gap-1.5">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              aria-label={`Jump to step ${idx + 1}: ${s.title}`}
              className="group py-1.5 cursor-pointer text-left focus:outline-none"
            >
              <div
                className={`h-1.5 rounded-full transition-all ${
                  idx === stepIdx
                    ? 'bg-[#0371D6]'
                    : idx < stepIdx
                    ? 'bg-[#13AA70]'
                    : 'bg-slate-300 group-hover:bg-slate-400'
                }`}
              />
              <span
                className={`block text-[10px] font-mono mt-1 truncate ${
                  idx === stepIdx ? 'text-[#0371D6] font-bold' : 'text-slate-500'
                }`}
              >
                Step {idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

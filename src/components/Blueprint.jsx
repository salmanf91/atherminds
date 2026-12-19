'use client';

import Icon from '@/components/Icon';

export default function Blueprint() {
  return (
    <section
      id="architecture"
      className="py-24 px-4 md:px-12 relative border-y border-white/20 bg-white overflow-hidden"
    >
      {/* Technical Grid Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(19, 170, 112, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(19, 170, 112, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="tech-grid-scan" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Principles */}
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sage/10 rounded-full w-fit border border-sage/20">
              <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
                System Architecture
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-ink tracking-tight">
              Architectural Blueprint
            </h2>

            <p className="text-base md:text-lg text-slate-ink leading-relaxed">
              We build on foundational principles of modern system design, ensuring your platform is future-proof, observable, and inherently scalable.
            </p>

            <div className="space-y-5 mt-3">
              {/* Item 1 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-cobalt/10 flex items-center justify-center shrink-0 border border-sage-deep/20 bg-white shadow-sm">
                  <Icon name="hub" className="text-sage-deep text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-ink">
                    Micro-services Topology
                  </h4>
                  <p className="text-sm text-slate-ink mt-0.5">
                    Decoupled services allowing independent scaling and isolated fault domains.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-cobalt/10 flex items-center justify-center shrink-0 border border-cobalt/20 bg-white shadow-sm">
                  <Icon name="water_drop" className="text-cobalt text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-ink">
                    Enterprise Data Lakes
                  </h4>
                  <p className="text-sm text-slate-ink mt-0.5">
                    Centralized repositories supporting structured and unstructured petabyte-scale data.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-sage-deep/10 flex items-center justify-center shrink-0 border border-sage-deep/20 bg-white shadow-sm">
                  <Icon name="security" className="text-sage-deep text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-ink">
                    Zero-Trust Security
                  </h4>
                  <p className="text-sm text-slate-ink mt-0.5">
                    Strict identity verification for every user, workload, and device attempting access on a private network.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Diagram Card */}
          <div className="w-full md:w-1/2">
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-black/10 shadow-xl relative bg-white/80 hover:shadow-2xl transition-all duration-300">
              {/* Decorative Corner UI Nodes */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border border-sage-deep/40 bg-white flex items-center justify-center text-[10px] text-sage-deep font-mono shadow-sm">
                +
              </div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border border-sage-deep/40 bg-white flex items-center justify-center text-[10px] text-sage-deep font-mono shadow-sm">
                +
              </div>
              <div className="absolute -top-3 -right-3 w-6 h-6 border border-sage-deep/40 bg-white flex items-center justify-center text-[10px] text-sage-deep font-mono shadow-sm">
                +
              </div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border border-sage-deep/40 bg-white flex items-center justify-center text-[10px] text-sage-deep font-mono shadow-sm">
                +
              </div>

              {/* Topology Grid */}
              <div className="grid grid-cols-2 gap-4 relative">
                {/* API Gateway */}
                <div className="border border-black/10 rounded-xl p-5 bg-white backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 hover:border-sage hover:shadow-md transition-all group cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-cobalt-deep/10 transition-colors">
                    <Icon name="api" className="text-slate-ink group-hover:text-sage text-xl" />
                  </div>
                  <span className="font-semibold text-xs tracking-wider uppercase text-ink">
                    API Gateway
                  </span>
                  <span className="text-[11px] text-gray-500">Rate limited & Auth</span>
                </div>

                {/* Edge Compute */}
                <div className="border border-black/10 rounded-xl p-5 bg-white backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 hover:border-cobalt hover:shadow-md transition-all group cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Icon name="cloud_done" className="text-cobalt text-xl" />
                  </div>
                  <span className="font-semibold text-xs tracking-wider uppercase text-ink">
                    Edge Compute
                  </span>
                  <span className="text-[11px] text-gray-500">&lt;10ms Global Pop</span>
                </div>

                {/* Core Orchestration Engine */}
                <div className="col-span-2 border border-black/10 rounded-xl p-5 bg-white backdrop-blur-sm flex items-center justify-center text-center gap-4 relative overflow-hidden group hover:border-sage hover:shadow-md transition-all cursor-default">
                  <div className="absolute inset-0 bg-cobalt/5 group-hover:bg-cobalt-deep/10 transition-colors" />
                  <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center relative z-10">
                    <Icon name="memory" className="text-sage-deep group-hover:text-sage text-2xl transition-colors" />
                  </div>
                  <div className="text-left relative z-10">
                    <span className="font-bold text-sm tracking-wide text-ink block">
                      Core Orchestration Engine
                    </span>
                    <span className="text-xs text-slate-ink">
                      Auto-scaling, consensus & event routing
                    </span>
                  </div>
                </div>

                {/* Cold Storage */}
                <div className="border border-black/10 rounded-xl p-5 bg-white backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 hover:border-sage hover:shadow-md transition-all group cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
                    <Icon name="storage" className="text-slate-ink group-hover:text-sage text-xl" />
                  </div>
                  <span className="font-semibold text-xs tracking-wider uppercase text-ink">
                    Cold Storage
                  </span>
                  <span className="text-[11px] text-gray-500">Immutable 11-Nines</span>
                </div>

                {/* In-Memory Cache */}
                <div className="border border-black/10 rounded-xl p-5 bg-white backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 hover:border-cobalt hover:shadow-md transition-all group cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Icon name="speed" className="text-sage-deep group-hover:text-cobalt text-xl" />
                  </div>
                  <span className="font-semibold text-xs tracking-wider uppercase text-ink">
                    In-Memory Cache
                  </span>
                  <span className="text-[11px] text-gray-500">Sub-millisecond read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


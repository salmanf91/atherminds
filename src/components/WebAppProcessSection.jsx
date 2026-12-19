import Link from 'next/link';

const LAUNCH_STAGES = [
  {
    step: '01',
    week: 'Week 1',
    stepUp: 'lg:mt-14',
    pillBg: 'bg-[#162442] text-white',
    title: 'Plan Screens & User Flows',
    detail: 'We map client logins, booking slots, or quote calculators so every step feels simple and natural.',
  },
  {
    step: '02',
    week: 'Weeks 2–4',
    stepUp: 'lg:mt-9',
    pillBg: 'bg-[#0a5bbe] text-white',
    title: 'Build Your Interactive Web App',
    detail: 'We build customer dashboards, online payments, and link everything cleanly with your office tools.',
  },
  {
    step: '03',
    week: 'Week 5',
    stepUp: 'lg:mt-4',
    pillBg: 'bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60] text-white',
    title: 'Speed, Security & Search Setup',
    detail: 'We test sub-second mobile speed, encrypted user logins, and clean Google indexing for public tools.',
  },
  {
    step: '04',
    week: 'Week 6',
    stepUp: 'lg:mt-0',
    pillBg: 'bg-[#0d8a60] text-white',
    title: 'Safe Launch & Team Training',
    detail: 'Your web app goes live cleanly across phones and laptops, with hands-on training and full ownership.',
  },
];

export default function WebAppProcessSection() {
  return (
    <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe] block mb-1">
              How We Launch in 6 Weeks
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight">
              Simple Step-by-Step Web App Rollout
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              A clear 6-week staircase—moving steadily from clickable screens to a live portal your staff and customers love using.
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

        {/* Ascending Architectural Staircase (Unique to Web Applications, Zero Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start pt-2">
          {LAUNCH_STAGES.map((st) => (
            <div key={st.step} className={`${st.stepUp} flex flex-col gap-4`}>
              {/* Floating Gradient Week Tag + Vertical Dashed Stem */}
              <div className="flex items-center gap-3">
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold shadow-sm ${st.pillBg}`}
                >
                  {st.week}
                </span>
                <span className="text-xs font-mono font-extrabold text-[#0a5bbe]/60">
                  #{st.step}
                </span>
              </div>

              <div className="pl-4 border-l-2 border-dashed border-[#0a5bbe]/25 space-y-2 py-1">
                <h3 className="text-lg font-bold text-[#0f1b33] leading-snug">{st.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

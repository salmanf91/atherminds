import Icon from '@/components/Icon';

const COMPARISON_PAIRS = [
  {
    id: 'time',
    topic: 'Daily Staff Effort',
    tilt: 'lg:-rotate-[0.8deg]',
    offset: '',
    before: {
      title: '2+ Hrs Lost Daily',
      desc: 'Manually re-typing bills into sheets & legacy tools.',
    },
    after: {
      title: 'Zero Re-Typing',
      desc: 'Enter once—updates ERP, accounting & stock automatically.',
    },
  },
  {
    id: 'safety',
    topic: 'Accuracy & Speed',
    tilt: 'lg:rotate-[0.8deg]',
    offset: 'lg:translate-y-8',
    before: {
      title: '#ERR! Formula Cracks',
      desc: 'One wrong edit corrupts months of figures.',
    },
    after: {
      title: 'Clean • Live in 6–10 Wks',
      desc: 'Built-in checks stop errors before saving.',
    },
  },
  {
    id: 'cost',
    topic: 'Software Cost',
    tilt: 'lg:rotate-[0.8deg]',
    offset: '',
    before: {
      title: 'Rising Per-Seat Rent',
      desc: 'Monthly SaaS fees jump with every new hire.',
    },
    after: {
      title: '₹0 Extra Fees • 100% Owned',
      desc: 'Add unlimited staff logins—code stays yours.',
    },
  },
  {
    id: 'clarity',
    topic: 'Owner Visibility',
    tilt: 'lg:-rotate-[0.8deg]',
    offset: 'lg:translate-y-8',
    before: {
      title: 'Blind Until Evening',
      desc: 'Waiting on branch calls for daily numbers.',
    },
    after: {
      title: 'Live Owner View',
      desc: 'Check today’s sales, profit & dues anywhere.',
    },
  },
];

function BeforeDiagram({ id }) {
  if (id === 'time') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <path d="M36 14 L74 14 M36 66 L74 66" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M40 14 C40 36 55 38 55 40 C55 42 40 44 40 66" stroke="#1e293b" strokeWidth="2" className="sketch-stroke" />
        <path d="M70 14 C70 36 55 38 55 40 C55 42 70 44 70 66" stroke="#1e293b" strokeWidth="2" className="sketch-stroke" />
        <path d="M55 43 L55 60" stroke="#b45309" strokeWidth="2" strokeDasharray="2 3" />
        <path d="M45 63 Q55 56 65 63" fill="#b45309" opacity="0.45" />
      </svg>
    );
  }
  if (id === 'safety') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <path d="M24 14 L84 12 L86 64 L22 66 Z" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <path d="M24 32 L84 31 M52 14 L52 65" stroke="#1e293b" strokeWidth="1" opacity="0.3" />
        <path d="M38 20 L60 37 L50 47 L72 60" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" className="sketch-stroke" />
        <text x="60" y="27" fill="#9a3412" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
          #ERR!
        </text>
      </svg>
    );
  }
  if (id === 'cost') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <ellipse cx="46" cy="62" rx="16" ry="4.5" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
        <ellipse cx="46" cy="53" rx="16" ry="4.5" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
        <ellipse cx="46" cy="44" rx="16" ry="4.5" stroke="#9a3412" strokeWidth="2" fill="#ffffff" />
        <path d="M72 58 Q82 38 90 16" stroke="#9a3412" strokeWidth="2.4" strokeLinecap="round" className="sketch-stroke" />
        <path d="M82 18 L91 14 L92 24" stroke="#9a3412" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
      <circle cx="48" cy="36" r="17" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <path d="M60 49 L76 65" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
      <text x="48" y="42" textAnchor="middle" fill="#9a3412" fontSize="18" fontWeight="bold" fontFamily="serif">
        ?
      </text>
      <text x="78" y="28" fill="#b45309" fontSize="13" fontWeight="bold" fontFamily="serif">
        ?
      </text>
    </svg>
  );
}

function AfterDiagram({ id }) {
  if (id === 'time') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <rect x="12" y="22" width="28" height="36" rx="4" stroke="#1e293b" strokeWidth="1.8" transform="rotate(-3 26 40)" fill="#ffffff" />
        <path d="M18 33 L34 32 M18 41 L32 40" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M44 32 Q56 16 68 32" stroke="#2F6BCB" strokeWidth="2.2" strokeLinecap="round" className="sketch-stroke" />
        <path d="M64 31 L70 34 L68 27" stroke="#2F6BCB" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="22" width="28" height="36" rx="4" stroke="#2E7D55" strokeWidth="2" transform="rotate(3 84 40)" fill="#ffffff" />
        <path d="M77 40 L82 46 L91 33" stroke="#2E7D55" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'safety') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <path d="M55 12 L79 21 L79 41 C79 56 55 68 55 68 C55 68 31 56 31 41 L31 21 Z" stroke="#2F6BCB" strokeWidth="2.2" fill="#ffffff" className="sketch-stroke" />
        <path d="M43 41 L51 50 L68 31" stroke="#2E7D55" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'cost') {
    return (
      <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
        <circle cx="34" cy="44" r="12" stroke="#2F6BCB" strokeWidth="2.2" fill="#ffffff" />
        <circle cx="34" cy="44" r="4" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M46 44 L86 44 M72 44 L72 54 M82 44 L82 57" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="86" cy="20" r="11" stroke="#2E7D55" strokeWidth="1.8" strokeDasharray="3 2" fill="#ffffff" />
        <text x="86" y="24" textAnchor="middle" fill="#0c5d43" fontSize="9.5" fontWeight="bold">
          ₹0
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 80" className="w-24 h-auto mx-auto" fill="none">
      <rect x="20" y="14" width="70" height="52" rx="6" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <path d="M32 56 L32 44" stroke="#2F6BCB" strokeWidth="7" strokeLinecap="round" className="sketch-stroke" />
      <path d="M47 56 L47 36" stroke="#2F6BCB" strokeWidth="7" strokeLinecap="round" className="sketch-stroke" />
      <path d="M62 56 L62 29" stroke="#2E7D55" strokeWidth="7" strokeLinecap="round" className="sketch-stroke" />
      <path d="M77 56 L77 22" stroke="#2E7D55" strokeWidth="7" strokeLinecap="round" className="sketch-stroke" />
    </svg>
  );
}

/**
 * Before/after comparison section highlighting manual spreadsheets vs. custom business software.
 */
export default function WhyUpgrade() {
  return (
    <section
      className="py-16 md:py-22 lg:pb-28 px-5 sm:px-6 md:px-12 bg-mist border-y border-line relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-mist/80 via-mist/35 to-mist/80 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
        {/* Heading and legend */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
              Why Businesses Upgrade
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight mt-1">
              From Scattered Spreadsheets to One Smooth System
            </h2>
            <svg viewBox="0 0 260 12" className="w-52 h-2.5 mt-2" fill="none">
              <path
                d="M2 8 Q70 2 130 7 T258 5"
                stroke="#2E7D55"
                strokeWidth="3"
                strokeLinecap="round"
                className="sketch-stroke"
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper border border-line text-ink">
              <span className="w-2 h-2 rounded-full bg-slate-ink" />
              Old Spreadsheet Way
            </span>
            <span className="text-slate-400">➔</span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-mist border border-sage/30 text-sage-deep">
              <span className="w-2 h-2 rounded-full bg-sage-deep" />
              Your Custom Software
            </span>
          </div>
        </div>

        {/* Comparison pairs */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 420"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none opacity-25"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M260 110 C540 30 700 220 940 160 C1060 130 920 350 620 290 C380 240 280 350 860 360"
              stroke="#2F6BCB"
              strokeWidth="2"
              strokeDasharray="7 7"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-10 lg:gap-y-12 relative z-10">
            {COMPARISON_PAIRS.map((pair) => (
              <div
                key={pair.id}
                className={`relative rounded-[36px] bg-white/95 border border-line shadow-[0_18px_45px_-16px_rgba(15,27,51,0.1)] p-2.5 sm:p-3 transition-transform duration-300 ${pair.tilt} ${pair.offset}`}
              >
                <div className="absolute -top-3.5 left-7 px-3.5 py-1 rounded-full bg-ink text-white text-[10px] font-mono font-bold uppercase tracking-widest shadow-sm">
                  {pair.topic}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch pt-2">
                  {/* Manual process */}
                  <div className="rounded-[28px] bg-paper border border-line p-4 sm:p-5 text-center flex flex-col justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink">
                      Before • Manual Process
                    </span>
                    <BeforeDiagram id={pair.id} />
                    <div>
                      <p className="text-sm sm:text-base font-extrabold text-ink">
                        {pair.before.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">{pair.before.desc}</p>
                    </div>
                  </div>

                  <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-slate-200/90 shadow-md items-center justify-center z-10">
                    <Icon name="arrow_forward" className="text-cobalt text-base font-bold" />
                  </div>

                  {/* Custom software */}
                  <div className="rounded-[28px] bg-gradient-to-br from-cobalt-mist to-sage-mist border border-sage/30 p-4 sm:p-5 text-center flex flex-col justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sage-deep">
                      After • Custom App
                    </span>
                    <AfterDiagram id={pair.id} />
                    <div>
                      <p className="text-sm sm:text-base font-extrabold text-cobalt">
                        {pair.after.title}
                      </p>
                      <p className="text-xs text-slate-700 mt-0.5 leading-snug">{pair.after.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

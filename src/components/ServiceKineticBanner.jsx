import Link from 'next/link';

const BANNER_THEMES = {
  // 1st Option: Deep Forest Emerald
  emerald: {
    sectionBg: 'bg-gradient-to-r from-[#00210f] via-[#004f2c] to-[#006a3c] text-white border-b border-white/15',
    gridBg:
      'linear-gradient(rgba(157, 245, 186, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(157, 245, 186, 0.14) 1px, transparent 1px)',
    glowPrimary: 'bg-[#13AA70]/30',
    glowSecondary: 'bg-[#9df5ba]/18',
    markerText: 'text-[#9df5ba]/60',
    crumbMuted: 'text-[#9df5ba]/80',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-[#9df5ba]',
    titleLead: 'text-white',
    titleGradient: 'from-[#9df5ba] to-[#d8e2ff]',
    subtitleText: 'text-emerald-100/90',
    radarDivider: 'border-white/15',
    radarTrack: 'rgba(157,245,186,0.28)',
    radarArc: '#9df5ba',
    radarDot: '#ffffff',
    radarIconWrap: 'bg-white/15 border-white/30',
    radarIcon: 'text-white',
    metricLabel: 'text-emerald-100/80',
    metricValue: 'text-[#9df5ba]',
    ctaClass: 'bg-white hover:bg-[#9df5ba] text-[#00210f] shadow-lg hover:shadow-xl',
  },
  // 2nd Option: Royal Ocean Blue
  ocean: {
    sectionBg: 'bg-gradient-to-r from-[#001a41] via-[#0a5bbe] to-[#0371D6] text-white border-b border-white/15',
    gridBg:
      'linear-gradient(rgba(173, 198, 255, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(173, 198, 255, 0.16) 1px, transparent 1px)',
    glowPrimary: 'bg-[#5e97fd]/30',
    glowSecondary: 'bg-[#adc6ff]/20',
    markerText: 'text-[#adc6ff]/60',
    crumbMuted: 'text-[#d8e2ff]/80',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-[#9df5ba]',
    titleLead: 'text-white',
    titleGradient: 'from-[#d8e2ff] to-[#9df5ba]',
    subtitleText: 'text-[#d8e2ff]/90',
    radarDivider: 'border-white/15',
    radarTrack: 'rgba(216,226,255,0.28)',
    radarArc: '#9df5ba',
    radarDot: '#ffffff',
    radarIconWrap: 'bg-white/15 border-white/30',
    radarIcon: 'text-white',
    metricLabel: 'text-[#d8e2ff]/80',
    metricValue: 'text-[#9df5ba]',
    ctaClass: 'bg-white hover:bg-[#9df5ba] text-[#001a41] shadow-lg hover:shadow-xl',
  },
  // 3rd Option: Emerald-to-Blue Brand Gradient
  'emerald-blue': {
    sectionBg: 'bg-gradient-to-r from-[#004f2c] via-[#066d3e] to-[#0371D6] text-white border-b border-white/15',
    gridBg:
      'linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(157, 245, 186, 0.12) 1px, transparent 1px)',
    glowPrimary: 'bg-[#13AA70]/25',
    glowSecondary: 'bg-[#5e97fd]/25',
    markerText: 'text-white/55',
    crumbMuted: 'text-white/80',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-[#9df5ba]',
    titleLead: 'text-white',
    titleGradient: 'from-[#9df5ba] to-[#d8e2ff]',
    subtitleText: 'text-white/85',
    radarDivider: 'border-white/15',
    radarTrack: 'rgba(255,255,255,0.28)',
    radarArc: '#9df5ba',
    radarDot: '#d8e2ff',
    radarIconWrap: 'bg-white/15 border-white/30',
    radarIcon: 'text-white',
    metricLabel: 'text-white/80',
    metricValue: 'text-[#9df5ba]',
    ctaClass: 'bg-white hover:bg-[#9df5ba] text-[#00210f] shadow-lg hover:shadow-xl',
  },
};

/**
 * Compact, themeable architectural banner for inner service pages.
 */
export default function ServiceKineticBanner({
  order,
  title,
  subtitle,
  icon = 'language',
  metricLabel = 'SYSTEM SLA',
  metricValue = '99.99% LIVE',
  ctaLabel = 'Start Building',
  parentLabel = 'Services',
  parentHref = '',
  theme = 'ocean',
}) {
  const t = BANNER_THEMES[theme] || BANNER_THEMES.ocean;
  const words = title.trim().split(' ');
  const leadWord = words.slice(0, -1).join(' ');
  const accentWord = words[words.length - 1];

  return (
    <section className={`py-10 md:py-14 px-5 sm:px-6 md:px-12 relative overflow-hidden ${t.sectionBg}`}>
      {/* Architectural Grid + Ambient Glows */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: t.gridBg,
          backgroundSize: '36px 36px',
        }}
      />
      <div className={`absolute -top-24 -left-16 w-80 h-80 rounded-full blur-[90px] pointer-events-none ${t.glowPrimary}`} />
      <div className={`absolute -bottom-24 right-10 w-80 h-80 rounded-full blur-[90px] pointer-events-none ${t.glowSecondary}`} />

      <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Minimal Bespoke Typography */}
        <div className="flex flex-col gap-2.5 max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest ${t.crumbMuted}`}
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {parentLabel && (
              <>
                <span className={t.crumbSlash}>/</span>
                {parentHref ? (
                  <Link href={parentHref} className="hover:text-white transition-colors">
                    {parentLabel}
                  </Link>
                ) : (
                  <span>{parentLabel}</span>
                )}
              </>
            )}
            <span className={t.crumbSlash}>/</span>
            <span className={`font-bold ${t.crumbActive}`}>{order}</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] lg:whitespace-nowrap font-extrabold tracking-tight leading-tight">
            {leadWord && <span className={t.titleLead}>{leadWord} </span>}
            <span className={`bg-gradient-to-r ${t.titleGradient} bg-clip-text text-transparent`}>
              {accentWord}
            </span>
          </h1>

          <p className={`text-xs sm:text-sm tracking-wide max-w-xl ${t.subtitleText}`}>{subtitle}</p>
        </div>

        {/* Right: Bespoke Kinetic Radar Sculpture + Action Pill */}
        <div className="flex items-center gap-6 self-start lg:self-center shrink-0">
          <div className={`hidden sm:flex items-center gap-4 pr-6 border-r ${t.radarDivider}`}>
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-16 h-16 animate-radar" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke={t.radarTrack}
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M40 6 A34 34 0 0 1 74 40"
                  fill="none"
                  stroke={t.radarArc}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="74" cy="40" r="3.5" fill={t.radarDot} />
              </svg>
              <div
                className={`absolute w-7 h-7 rounded-lg border shadow-xs flex items-center justify-center backdrop-blur-md ${t.radarIconWrap}`}
              >
                <span className={`material-symbols-outlined text-base ${t.radarIcon}`}>{icon}</span>
              </div>
            </div>

            <div className="font-mono text-[11px] leading-tight">
              <span className={`block ${t.metricLabel}`}>{metricLabel}</span>
              <span className={`font-bold ${t.metricValue}`}>{metricValue}</span>
            </div>
          </div>

          <a
            href="#final-cta"
            className={`group px-5 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 inline-flex items-center gap-2 shrink-0 ${t.ctaClass}`}
          >
            <span>{ctaLabel}</span>
            <span className="material-symbols-outlined text-base group-hover:translate-x-0.5 transition-transform">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

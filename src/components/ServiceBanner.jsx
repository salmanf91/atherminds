import Link from 'next/link';
import Icon from '@/components/Icon';

const BANNER_THEMES = {
  // Dark ink Theme A surface
  emerald: {
    sectionBg: 'bg-ink bg-grain text-white border-b border-line-dark',
    gridBg:
      'linear-gradient(rgba(78, 167, 117, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(78, 167, 117, 0.12) 1px, transparent 1px)',
    glowPrimary: 'bg-sage/20',
    glowSecondary: 'bg-cobalt/20',
    markerText: 'text-sage-soft/60',
    crumbMuted: 'text-sage-soft/80',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-sage-soft',
    titleLead: 'text-white',
    titleGradient: 'from-cobalt-soft via-teal to-sage-soft',
    subtitleText: 'text-ink-muted',
    radarDivider: 'border-line-dark',
    radarTrack: 'rgba(140,224,174,0.28)',
    radarArc: '#4EA775',
    radarDot: '#F7F9FB',
    radarIconWrap: 'bg-white/10 border-line-dark',
    radarIcon: 'text-white',
    metricLabel: 'text-ink-muted',
    metricValue: 'text-sage-soft',
    ctaClass: 'bg-cobalt hover:bg-cobalt-deep text-white shadow-sm',
  },
  // Standard Theme A banner surface
  ocean: {
    sectionBg: 'bg-ink bg-grain text-white border-b border-line-dark',
    gridBg:
      'linear-gradient(rgba(125, 176, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 176, 255, 0.12) 1px, transparent 1px)',
    glowPrimary: 'bg-cobalt/20',
    glowSecondary: 'bg-sage/20',
    markerText: 'text-cobalt-soft/60',
    crumbMuted: 'text-ink-muted',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-sage-soft',
    titleLead: 'text-white',
    titleGradient: 'from-cobalt-soft via-teal to-sage-soft',
    subtitleText: 'text-ink-muted',
    radarDivider: 'border-line-dark',
    radarTrack: 'rgba(125,176,255,0.28)',
    radarArc: '#4EA775',
    radarDot: '#F7F9FB',
    radarIconWrap: 'bg-white/10 border-line-dark',
    radarIcon: 'text-white',
    metricLabel: 'text-ink-muted',
    metricValue: 'text-sage-soft',
    ctaClass: 'bg-cobalt hover:bg-cobalt-deep text-white shadow-sm',
  },
  // Compact dark Theme A variant
  'emerald-blue': {
    sectionBg: 'bg-ink bg-grain text-white border-b border-line-dark',
    gridBg:
      'linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(78, 167, 117, 0.08) 1px, transparent 1px)',
    glowPrimary: 'bg-sage/20',
    glowSecondary: 'bg-cobalt/20',
    markerText: 'text-white/55',
    crumbMuted: 'text-ink-muted',
    crumbSlash: 'text-white/30',
    crumbActive: 'text-sage-soft',
    titleLead: 'text-white',
    titleGradient: 'from-cobalt-soft via-teal to-sage-soft',
    subtitleText: 'text-ink-muted',
    radarDivider: 'border-line-dark',
    radarTrack: 'rgba(255,255,255,0.24)',
    radarArc: '#4EA775',
    radarDot: '#7DB0FF',
    radarIconWrap: 'bg-white/10 border-line-dark',
    radarIcon: 'text-white',
    metricLabel: 'text-ink-muted',
    metricValue: 'text-sage-soft',
    ctaClass: 'bg-cobalt hover:bg-cobalt-deep text-white shadow-sm',
  },
};

/**
 * Compact header banner for service and company inner pages.
 */
export default function ServiceBanner({
  order,
  title,
  subtitle,
  icon = 'language',
  metricLabel = 'OWNERSHIP',
  metricValue = '100% YOUR CODE',
  ctaLabel = 'Start Building',
  ctaHref = '#final-cta',
  parentLabel = 'Services',
  parentHref = '',
  theme = 'ocean',
}) {
  const t = BANNER_THEMES[theme] || BANNER_THEMES.ocean;
  const words = title.trim().split(' ');
  const leadWord = words.slice(0, -1).join(' ');
  const accentWord = words[words.length - 1];

  return (
    <section className={`pt-28 pb-10 md:pt-32 md:pb-14 px-5 sm:px-6 md:px-12 relative overflow-hidden ${t.sectionBg}`}>
      {/* Background grid overlay */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: t.gridBg,
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Breadcrumb, page heading, and subtitle */}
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

        {/* Status badge and anchor CTA */}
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
                className={`absolute w-7 h-7 rounded-lg border shadow-xs flex items-center justify-center ${t.radarIconWrap}`}
              >
                <Icon name={icon} className={`text-base ${t.radarIcon}`} />
              </div>
            </div>

            <div className="font-mono text-[11px] leading-tight">
              <span className={`block ${t.metricLabel}`}>{metricLabel}</span>
              <span className={`font-bold ${t.metricValue}`}>{metricValue}</span>
            </div>
          </div>

          {ctaHref.startsWith('#') ? (
            <a
              href={ctaHref}
              className={`group px-5 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 inline-flex items-center gap-2 shrink-0 ${t.ctaClass}`}
            >
              <span>{ctaLabel}</span>
              <Icon name="arrow_forward" className="text-base group-hover:translate-x-0.5 transition-transform" />
            </a>
          ) : (
            <Link
              href={ctaHref}
              className={`group px-5 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 inline-flex items-center gap-2 shrink-0 ${t.ctaClass}`}
            >
              <span>{ctaLabel}</span>
              <Icon name="arrow_forward" className="text-base group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

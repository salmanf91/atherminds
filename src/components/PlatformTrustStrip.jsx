const PLATFORMS = [
  'ERPNext',
  'Tally Prime',
  'AWS',
  'Google Cloud',
  'Next.js',
  'PostgreSQL',
  'React Native',
];

export default function PlatformTrustStrip() {
  return (
    <section
      aria-label="Tools and platforms we work with"
      className="py-8 px-5 sm:px-6 md:px-12 bg-paper border-b border-line"
    >
      <div className="container-page flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <span className="type-mono-label text-slate-ink shrink-0">
          Built with proven platforms
        </span>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {PLATFORMS.map((platform) => (
            <li
              key={platform}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-ink/70"
            >
              {platform}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

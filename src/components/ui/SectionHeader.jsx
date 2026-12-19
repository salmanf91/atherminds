import { SparkMark } from '@/components/SparkMotif';

/**
 * Standard section header: mono eyebrow, display headline with optional
 * signature gradient highlight phrase, thin 2px accent rule, and body intro.
 */
export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  titleSuffix = '',
  description,
  align = 'left',
  dark = false,
  className = '',
  as = 'h2',
}) {
  const HeadingTag = as;
  const centered = align === 'center';

  return (
    <div
      className={`space-y-4 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 type-mono-label ${
            dark ? 'text-sage-soft' : 'text-sage-deep'
          }`}
        >
          <SparkMark className="w-3.5 h-3.5 shrink-0" />
          <span>{eyebrow}</span>
        </div>
      )}

      <HeadingTag className={`type-h2 ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
        {highlight && (
          <>
            {' '}
            <span className={dark ? 'text-spark-gradient-dark' : 'text-spark-gradient'}>
              {highlight}
            </span>
          </>
        )}
        {titleSuffix && <> {titleSuffix}</>}
      </HeadingTag>

      <div className={`rule-spark ${centered ? 'mx-auto' : ''}`} aria-hidden="true" />

      {description && (
        <p className={`type-body ${dark ? 'text-ink-muted' : 'text-slate-ink'} ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
}

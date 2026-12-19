import Link from 'next/link';
import Icon from '@/components/Icon';

const VARIANT_CLASSES = {
  primary:
    'group relative overflow-hidden bg-cobalt hover:bg-cobalt-deep text-white border border-transparent shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)]',
  secondary:
    'group bg-transparent border border-ink/20 text-ink hover:border-cobalt hover:text-cobalt bg-white/60 hover:bg-white',
  ghost:
    'group bg-transparent border border-line-dark text-white hover:border-cobalt-soft hover:bg-white/10',
  link:
    'group inline-flex items-center gap-1.5 text-cobalt hover:text-cobalt-deep font-semibold px-1 py-2 underline-offset-4 hover:underline',
};

function renderInner(children, icon, variant) {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            background: 'linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)',
          }}
        />
      )}
      <span>{children}</span>
      {icon && (
        <Icon
          name={icon}
          className="text-base transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );
}

/**
 * Shared ButtonLink primitive with 48px minimum touch target.
 */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon = 'arrow_forward',
  className = '',
  ...rest
}) {
  if (variant === 'link') {
    return (
      <Link href={href} className={`${VARIANT_CLASSES.link} min-h-[48px] ${className}`} {...rest}>
        {renderInner(children, icon, variant)}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[10px] font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`}
      {...rest}
    >
      {renderInner(children, icon, variant)}
    </Link>
  );
}

/**
 * Shared interactive Button primitive with 48px minimum touch target.
 */
export function Button({
  type = 'button',
  children,
  variant = 'primary',
  icon,
  className = '',
  ...rest
}) {
  if (variant === 'link') {
    return (
      <button
        type={type}
        className={`${VARIANT_CLASSES.link} min-h-[48px] cursor-pointer ${className}`}
        {...rest}
      >
        {renderInner(children, icon, variant)}
      </button>
    );
  }

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[10px] font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`}
      {...rest}
    >
      {renderInner(children, icon, variant)}
    </button>
  );
}

const CARD_VARIANTS = {
  flat: 'bg-white border border-line text-ink rounded-[16px]',
  elevated:
    'bg-white border border-line text-ink rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:border-cobalt/35 transition-all duration-200',
  dark: 'bg-ink border border-line-dark text-white rounded-[16px] shadow-[var(--shadow-soft)]',
};

export default function Card({
  variant = 'flat',
  className = '',
  children,
  ...rest
}) {
  return (
    <div className={`${CARD_VARIANTS[variant] || CARD_VARIANTS.flat} ${className}`} {...rest}>
      {children}
    </div>
  );
}

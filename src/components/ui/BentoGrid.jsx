export function BentoGrid({ children, className = '' }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-12 gap-5 ${className}`}>
      {children}
    </div>
  );
}

export function BentoItem({ span = 'md:col-span-4', className = '', children }) {
  return <div className={`${span} ${className}`}>{children}</div>;
}

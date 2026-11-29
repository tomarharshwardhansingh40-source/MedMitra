export default function Chip({
  active = false,
  onClick,
  children,
  className = '',
  type = 'button',
}) {
  const base =
    'inline-flex min-h-[44px] items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm';
  const style = active
    ? 'brand-gradient border-transparent text-white shadow-sm'
    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-indigo-300 dark:hover:border-cyan-400/50';

  if (!onClick) {
    return <span className={`${base} ${style} ${className}`}>{children}</span>;
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${style} ${className}`}>
      {children}
    </button>
  );
}

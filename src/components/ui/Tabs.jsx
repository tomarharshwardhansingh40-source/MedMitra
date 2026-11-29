import { motion } from 'framer-motion';

export default function Tabs({
  items = [],
  value,
  onChange,
  layoutId = 'aurora-tabs',
  variant = 'underline',
  ariaLabel = 'Tabs',
  className = '',
}) {
  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = items[(idx + 1) % items.length];
      onChange(typeof next === 'string' ? next : next.key);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = items[(idx - 1 + items.length) % items.length];
      onChange(typeof prev === 'string' ? prev : prev.key);
    }
  };

  if (variant === 'pill') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-slate-100/80 p-1.5 dark:bg-white/5 ${className}`}
      >
        {items.map((item, idx) => {
          const key = typeof item === 'string' ? item : item.key;
          const label = typeof item === 'string' ? item : item.label;
          const Icon = typeof item === 'string' ? null : item.Icon;
          const active = value === key;

          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              type="button"
              onClick={() => onChange(key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative z-10 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                active
                  ? 'text-white'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="brand-gradient absolute inset-0 -z-10 rounded-xl shadow-sm"
                />
              )}
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex gap-1 border-b border-[var(--border)] ${className}`}
    >
      {items.map((item, idx) => {
        const key = typeof item === 'string' ? item : item.key;
        const label = typeof item === 'string' ? item : item.label;
        const Icon = typeof item === 'string' ? null : item.Icon;
        const active = value === key;

        return (
          <button
            key={key}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            type="button"
            onClick={() => onChange(key)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-1.5 px-2 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              active
                ? 'text-indigo-600 dark:text-cyan-300'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            {Icon && <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />}
            <span>{label}</span>
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="brand-gradient absolute inset-x-2 -bottom-px h-0.5 rounded-full"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

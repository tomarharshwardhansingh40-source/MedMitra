import { motion, useReducedMotion } from 'framer-motion';

export default function EmptyIllustration({ variant = 'empty', title, subtitle }) {
  const prefersReducedMotion = useReducedMotion();
  const isError = variant === 'error';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center justify-center px-4 py-6 text-center"
    >
      <motion.svg
        viewBox="0 0 96 96"
        className="h-16 w-16"
        fill="none"
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle
          cx="48"
          cy="48"
          r="40"
          className={
            isError
              ? 'fill-red-50 stroke-red-200 dark:fill-red-950/40 dark:stroke-red-800'
              : 'fill-indigo-50 stroke-indigo-200 dark:fill-indigo-950/40 dark:stroke-indigo-700'
          }
          strokeWidth="2"
        />
        <rect
          x="30"
          y="24"
          width="36"
          height="46"
          rx="6"
          className="fill-white stroke-slate-300 dark:fill-[#131336] dark:stroke-white/20"
          strokeWidth="2"
        />
        {isError ? (
          <path
            d="M48 39v12m0 6h.01"
            stroke="#ef4444"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M38 42h20M38 50h14M38 58h10"
            stroke="#4f46e5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </motion.svg>

      {title && (
        <p className="mt-3 text-sm font-semibold text-[var(--text)]">{title}</p>
      )}
      {subtitle && (
        <p className="mt-1 max-w-sm text-xs text-[var(--muted)]">{subtitle}</p>
      )}
    </motion.div>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, Loader2 } from 'lucide-react';

const STEPS = [
  { key: 'uploading', label: 'Uploading' },
  { key: 'reading', label: 'Reading' },
  { key: 'explaining', label: 'Explaining' },
];

export default function ScanLoader({ file, stage = 'uploading' }) {
  const prefersReducedMotion = useReducedMotion();
  const activeIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.key === stage)
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="glass-card rounded-2xl p-6 text-center shadow-card transition-colors duration-300 sm:p-10"
    >
      <div className="relative mx-auto flex h-56 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl bg-slate-900/5 p-4 dark:bg-slate-900/60 sm:h-64">
        {[
          'left-2.5 top-2.5 border-l-4 border-t-4 rounded-tl-lg',
          'right-2.5 top-2.5 border-r-4 border-t-4 rounded-tr-lg',
          'bottom-2.5 left-2.5 border-b-4 border-l-4 rounded-bl-lg',
          'bottom-2.5 right-2.5 border-b-4 border-r-4 rounded-br-lg',
        ].map((pos, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.55, 1, 0.55], scale: [1, 1.06, 1] }
            }
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.12,
            }}
            className={`pointer-events-none absolute z-20 h-6 w-6 border-brand-teal dark:border-brand-neon-teal ${pos}`}
          />
        ))}

        {file && !file.isPdf && file.previewUrl ? (
          <img
            src={file.previewUrl}
            alt={file.name}
            className="h-full w-full rounded-xl object-cover opacity-90"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-teal-100 bg-white px-4 shadow-sm dark:border-white/10 dark:bg-slate-800">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="max-w-full truncate text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
              {file?.name || 'Medical Report'}
            </p>
            <div className="w-3/4 space-y-2">
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700" />
              <div className="h-2 w-5/6 rounded-full bg-slate-100 dark:bg-slate-700" />
            </div>
          </div>
        )}

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ y: -96, opacity: 0.7 }}
            animate={{ y: [-96, 96, -96], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-3 top-1/2 z-10 h-1 rounded-full bg-gradient-to-r from-transparent via-brand-teal to-transparent shadow-[0_0_14px_3px_rgba(13,148,136,0.5)]"
          />
        )}
      </div>

      {/* Real 3-step stepper */}
      <ol
        aria-label="Analysis progress"
        className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2"
      >
        {STEPS.map((step, idx) => {
          const isDone = idx < activeIdx;
          const isCurrent = idx === activeIdx;

          return (
            <li
              key={step.key}
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50 text-status-normal dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : isCurrent
                    ? 'border-brand-teal bg-brand-mint-soft text-brand-teal-dark dark:border-brand-neon-teal dark:bg-teal-950/60 dark:text-brand-neon-teal'
                    : 'border-slate-200 bg-white/60 text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-500'
              }`}
            >
              {isDone ? (
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : isCurrent ? (
                <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-current opacity-50" />
              )}
              <span>{step.label}</span>
            </li>
          );
        })}
      </ol>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Your report is processed in memory and never stored
      </p>
    </motion.div>
  );
}

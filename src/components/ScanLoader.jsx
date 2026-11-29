import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, Loader2 } from 'lucide-react';
import Card from './ui/Card';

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
    >
      <Card padding="p-6 sm:p-10" className="rounded-3xl text-center">
        <div className="relative mx-auto flex h-56 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl bg-indigo-950/5 p-4 dark:bg-white/5 sm:h-64">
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
              className={`pointer-events-none absolute z-20 h-6 w-6 border-indigo-600 dark:border-cyan-400 ${pos}`}
            />
          ))}

          {file && !file.isPdf && file.previewUrl ? (
            <img
              src={file.previewUrl}
              alt={file.name}
              className="h-full w-full rounded-xl object-cover opacity-90"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                <FileText className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="max-w-full truncate text-xs font-semibold text-[var(--text)] sm:text-sm">
                {file?.name || 'Medical Report'}
              </p>
              <div className="w-3/4 space-y-2">
                <div className="h-2 rounded-full bg-slate-200/70 dark:bg-white/10" />
                <div className="h-2 w-5/6 rounded-full bg-slate-200/70 dark:bg-white/10" />
              </div>
            </div>
          )}

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ y: -96, opacity: 0.7 }}
              animate={{ y: [-96, 96, -96], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="brand-gradient pointer-events-none absolute inset-x-3 top-1/2 z-10 h-1 rounded-full shadow-glow-indigo"
            />
          )}
        </div>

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
                    ? 'border-green-200 bg-status-normal-bg text-status-normal dark:border-green-800/60 dark:text-green-300'
                    : isCurrent
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-cyan-400/50 dark:bg-indigo-500/20 dark:text-cyan-300'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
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

        <p className="mt-3 text-xs text-[var(--muted)]">
          Your report is processed in memory and never stored
        </p>
      </Card>
    </motion.div>
  );
}

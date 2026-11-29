import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText } from 'lucide-react';

const SCAN_MESSAGES = [
  'Reading your report...',
  'Checking reference ranges...',
  'Writing in simple words...',
];

export default function ScanLoader({ file }) {
  const prefersReducedMotion = useReducedMotion();
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % SCAN_MESSAGES.length);
    }, 1700);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="rounded-2xl border border-teal-100 bg-white p-6 text-center shadow-card transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800 sm:p-10"
    >
      <div className="relative mx-auto flex h-64 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl bg-slate-900/5 p-4 dark:bg-slate-900/60 sm:h-72">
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
            className={`pointer-events-none absolute z-20 h-6 w-6 border-brand-teal dark:border-teal-400 ${pos}`}
          />
        ))}

        {file && !file.isPdf && file.previewUrl ? (
          <img
            src={file.previewUrl}
            alt={file.name}
            className="h-full w-full rounded-xl object-cover opacity-90"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-teal-100 bg-white px-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-teal-300">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="max-w-full truncate text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
              {file?.name || 'Medical Report'}
            </p>
            <div className="w-3/4 space-y-2">
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700" />
              <div className="h-2 w-5/6 rounded-full bg-slate-100 dark:bg-slate-700" />
              <div className="h-2 w-2/3 rounded-full bg-slate-100 dark:bg-slate-700" />
            </div>
          </div>
        )}

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ y: -110, opacity: 0.7 }}
            animate={{ y: [-110, 110, -110], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-3 top-1/2 z-10 h-1 rounded-full bg-gradient-to-r from-transparent via-brand-teal to-transparent shadow-[0_0_16px_4px_rgba(13,148,136,0.55)]"
          />
        )}
      </div>

      <div className="mt-6 flex h-8 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={SCAN_MESSAGES[messageIndex]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="text-sm font-semibold text-brand-teal-dark dark:text-teal-300 sm:text-base"
          >
            {SCAN_MESSAGES[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Your report is never saved on our servers
      </p>
    </motion.div>
  );
}

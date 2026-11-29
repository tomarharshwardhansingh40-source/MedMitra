import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Globe2, Lock, Sparkles, UploadCloud, X } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

const STEPS = [
  {
    step: '1',
    title: 'Upload or try a sample',
    desc: 'Drop a lab photo or PDF, or load our instant sample report.',
    Icon: UploadCloud,
  },
  {
    step: '2',
    title: 'Pick your language',
    desc: 'English, Hindi, Hinglish, Marathi, Tamil, Bengali, or Gujarati.',
    Icon: Globe2,
  },
  {
    step: '3',
    title: 'Get clear answers',
    desc: 'See test ranges, diet tips, and smart questions for your doctor.',
    Icon: Sparkles,
  },
];

export default function WelcomeOverlay({ open, onClose, onTrySample }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="welcome-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative w-full max-w-lg rounded-2xl bg-white/95 p-5 shadow-soft dark:bg-[#081d26]/95 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close welcome guide"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
              Welcome to ReportSaathi
            </span>

            <h2
              id="welcome-title"
              className="mt-3 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
            >
              Understand your lab report in 30 seconds
            </h2>

            <div className="mt-5 space-y-3">
              {STEPS.map(({ step, title, desc, Icon }) => (
                <div
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-teal-100/80 bg-brand-mint-soft/60 p-3 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                      {step}. {title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-medium text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200">
              <Lock className="h-4 w-4 shrink-0 text-brand-teal dark:text-brand-neon-teal" aria-hidden="true" />
              <span>
                Privacy promise: Reports are processed in memory only and never stored.
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onTrySample}
                className="rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-brand-neon-teal sm:text-sm"
              >
                Try sample report
              </button>
              <MagneticButton
                type="button"
                onClick={onClose}
                className="rounded-xl bg-gradient-to-r from-brand-teal to-brand-emerald px-5 py-2.5 text-xs font-semibold text-white shadow-sm sm:text-sm"
              >
                Get started
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

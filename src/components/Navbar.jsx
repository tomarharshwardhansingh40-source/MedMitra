import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Moon, ShieldCheck, Sun } from 'lucide-react';

export default function Navbar({ darkMode, onToggleDarkMode }) {
  const prefersReducedMotion = useReducedMotion();

  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="sticky top-0 z-30 border-b border-teal-100/80 bg-white/85 backdrop-blur-md transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/85"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-teal text-white shadow-sm">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            Report<span className="text-brand-teal dark:text-teal-400">Saathi</span>
          </span>
        </a>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-mint-soft px-3 py-1 text-xs font-medium text-teal-800 dark:bg-teal-950/70 dark:text-teal-300 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-teal dark:text-teal-400" aria-hidden="true" />
            Private &amp; Instant
          </span>

          <motion.button
            type="button"
            onClick={onToggleDarkMode}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors duration-300 hover:border-teal-200 hover:bg-brand-mint-soft dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            <AnimatePresence mode="wait" initial={false}>
              {darkMode ? (
                <motion.span
                  key="sun"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={scrollToUpload}
            className="rounded-xl bg-brand-teal px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark sm:px-4 sm:text-sm"
          >
            Explain Report
          </button>
        </div>
      </div>
    </motion.header>
  );
}

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Contrast, Moon, ShieldCheck, Sun, Type } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

export default function Navbar({
  darkMode,
  onToggleDarkMode,
  largeText,
  onToggleLargeText,
  highContrast,
  onToggleHighContrast,
  onScrollToUpload,
}) {
  const prefersReducedMotion = useReducedMotion();

  const handleScroll = () => {
    if (onScrollToUpload) {
      onScrollToUpload();
    } else {
      document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="sticky top-0 z-30 border-b border-teal-100/80 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#06141b]/80"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <motion.span
            initial={prefersReducedMotion ? false : { y: -22, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-teal to-brand-emerald text-white shadow-sm dark:shadow-glow-teal"
          >
            <Activity className="h-5 w-5" aria-hidden="true" />
          </motion.span>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            Report<span className="text-brand-teal dark:text-brand-neon-teal">Saathi</span>
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-mint-soft px-3 py-1 text-xs font-medium text-teal-800 dark:border dark:border-white/10 dark:bg-white/5 dark:text-brand-neon-teal lg:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-teal dark:text-brand-neon-teal" aria-hidden="true" />
            Private &amp; Instant
          </span>

          {/* Accessibility: Large text toggle */}
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label="Toggle large text"
            title="Large text"
            className={`flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
              largeText
                ? 'border-brand-teal bg-brand-teal text-white dark:border-brand-neon-teal dark:bg-brand-neon-teal dark:text-slate-950'
                : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-slate-200'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">A+</span>
          </button>

          {/* Accessibility: High contrast toggle */}
          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={highContrast}
            aria-label="Toggle high contrast"
            title="High contrast"
            className={`flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
              highContrast
                ? 'border-brand-teal bg-brand-teal text-white dark:border-brand-neon-teal dark:bg-brand-neon-teal dark:text-slate-950'
                : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-slate-200'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Contrast</span>
          </button>

          {/* Dark mode toggle */}
          <motion.button
            type="button"
            onClick={onToggleDarkMode}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors duration-300 hover:border-teal-200 hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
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

          <MagneticButton
            type="button"
            onClick={handleScroll}
            shine={false}
            className="rounded-xl bg-brand-teal px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark dark:bg-brand-neon-teal dark:text-slate-950 dark:hover:bg-teal-300 sm:px-4 sm:text-sm"
          >
            Explain Report
          </MagneticButton>
        </div>
      </div>
    </motion.header>
  );
}

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Contrast, Moon, ShieldCheck, Sun, Type } from 'lucide-react';
import Button from './ui/Button';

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
      className="sticky top-0 z-30 border-b border-[var(--border)] bg-white/80 backdrop-blur-md transition-colors duration-300 dark:bg-[#0a0a1f]/80"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <motion.span
            initial={prefersReducedMotion ? false : { y: -22, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.05 }}
            className="brand-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-soft"
          >
            <Activity className="h-5 w-5" aria-hidden="true" />
          </motion.span>
          <span className="text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">
            Report<span className="text-indigo-600 dark:text-cyan-400">Saathi</span>
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-white/5 dark:text-cyan-300 lg:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            Private &amp; Instant
          </span>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            aria-label="Toggle large text"
            title="Large text"
            className={`flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
              largeText
                ? 'brand-gradient border-transparent text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-indigo-300 dark:hover:border-cyan-400/50'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">A+</span>
          </button>

          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={highContrast}
            aria-label="Toggle high contrast"
            title="High contrast"
            className={`flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
              highContrast
                ? 'brand-gradient border-transparent text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-indigo-300 dark:hover:border-cyan-400/50'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Contrast</span>
          </button>

          <motion.button
            type="button"
            onClick={onToggleDarkMode}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-300 hover:border-indigo-300 dark:text-amber-300 dark:hover:border-cyan-400/50"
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

          <Button size="sm" onClick={handleScroll}>
            Explain Report
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

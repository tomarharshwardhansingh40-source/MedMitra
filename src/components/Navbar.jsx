import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Contrast,
  Globe2,
  Menu,
  Moon,
  Sun,
  Type,
  X,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';

const CENTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/analyze', label: 'Analyze' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/features', label: 'Features' },
  { to: '/learn', label: 'Learn' },
  { to: '/faq', label: 'FAQ' },
];

const DRAWER_LINKS = [
  ...CENTER_LINKS,
  { to: '/history', label: 'Session History' },
  { to: '/about', label: 'About & Privacy' },
  { to: '/contact', label: 'Contact' },
];

const LANGUAGES = [
  'English',
  'Hindi',
  'Hinglish',
  'Marathi',
  'Tamil',
  'Bengali',
  'Gujarati',
];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const {
    language,
    setLanguage,
    darkMode,
    toggleDarkMode,
    largeText,
    toggleLargeText,
    highContrast,
    toggleHighContrast,
  } = useReport();

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-white/85 backdrop-blur-md transition-colors duration-300 dark:bg-[#0a0a1f]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Logo */}
        <Link to="/" className="flex min-h-[44px] shrink-0 items-center gap-2.5">
          <motion.span
            initial={prefersReducedMotion ? false : { y: -18, scale: 0.85, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="brand-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-soft"
          >
            <Activity className="h-5 w-5" aria-hidden="true" />
          </motion.span>
          <span className="text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">
            Report<span className="text-indigo-600 dark:text-cyan-400">Saathi</span>
          </span>
        </Link>

        {/* Center: Desktop nav links with animated layoutId underline */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {CENTER_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex min-h-[44px] items-center rounded-xl px-3 py-2 text-xs font-semibold transition-colors xl:text-sm ${
                  isActive
                    ? 'text-indigo-700 dark:text-cyan-300'
                    : 'text-[var(--muted)] hover:bg-slate-100/70 hover:text-[var(--text)] dark:hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="brand-gradient absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Language dropdown, theme, accessibility, CTA, mobile hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <label className="relative hidden items-center sm:inline-flex">
            <Globe2
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400"
              aria-hidden="true"
            />
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-8 pr-2.5 text-xs font-semibold text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-[#12122d]"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            aria-label="Toggle large text"
            title="Large text"
            className={`hidden h-11 min-w-[44px] items-center justify-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors sm:inline-flex ${
              largeText
                ? 'brand-gradient border-transparent text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)]'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>A+</span>
          </button>

          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            aria-label="Toggle high contrast"
            title="High contrast"
            className={`hidden h-11 min-w-[44px] items-center justify-center gap-1 rounded-xl border px-2.5 text-xs font-semibold transition-colors xl:inline-flex ${
              highContrast
                ? 'brand-gradient border-transparent text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)]'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <motion.button
            type="button"
            onClick={toggleDarkMode}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-300 hover:border-indigo-300 dark:text-amber-300"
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

          <Link
            to="/analyze"
            className="brand-gradient hidden min-h-[44px] items-center rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-soft transition-all hover:brightness-110 sm:inline-flex sm:text-sm"
          >
            Analyze report
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] lg:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 shadow-soft dark:bg-[#0e0e29] lg:hidden"
          >
            <nav aria-label="Mobile menu" className="grid grid-cols-2 gap-2">
              {DRAWER_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'brand-gradient text-white'
                        : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] dark:bg-[#12122d]"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleLargeText}
                  aria-pressed={largeText}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    largeText
                      ? 'brand-gradient border-transparent text-white'
                      : 'border-[var(--border)] text-[var(--text)]'
                  }`}
                >
                  Large Text
                </button>
                <button
                  type="button"
                  onClick={toggleHighContrast}
                  aria-pressed={highContrast}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    highContrast
                      ? 'brand-gradient border-transparent text-white'
                      : 'border-[var(--border)] text-[var(--text)]'
                  }`}
                >
                  High Contrast
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Globe2, Lock, Sparkles, Stethoscope } from 'lucide-react';

const HEADLINE_WORDS = ['Understand', 'your', 'medical', 'report', 'in', '30', 'seconds.'];

const TRUST_CHIPS = [
  { label: 'Hindi + English', icon: Globe2 },
  { label: 'Never stored', icon: Lock },
  { label: 'Not a diagnosis', icon: Stethoscope },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 22,
    },
  },
};

const chipContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.45,
    },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 22,
    },
  },
};

export default function Hero({ onTrySample }) {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-brand-mint-soft via-white to-slate-50 px-4 pb-16 pt-14 transition-colors duration-300 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:px-6 sm:pb-24 sm:pt-24"
    >
      {/* Soft floating gradient blobs (transform + opacity only) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -18, 0], opacity: [0.45, 0.65, 0.45] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 -top-16 h-72 w-72 rounded-full bg-brand-mint/70 blur-3xl dark:bg-teal-900/35 sm:h-96 sm:w-96"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 20, 0], opacity: [0.35, 0.55, 0.35] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-teal-200/50 blur-3xl dark:bg-teal-800/25 sm:h-[26rem] sm:w-[26rem]"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Animated ECG / Heartbeat SVG line behind the headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 -translate-y-1/2 opacity-25 sm:opacity-35"
        >
          <svg
            viewBox="0 0 800 140"
            fill="none"
            className="mx-auto h-28 w-full max-w-3xl sm:h-36"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0 75 L165 75 L195 75 L215 45 L235 105 L260 15 L285 125 L308 62 L328 75 L475 75 L505 75 L525 50 L542 100 L565 20 L588 120 L610 64 L630 75 L800 75"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0.3 }}
              animate={
                prefersReducedMotion
                  ? { pathLength: 1, opacity: 0.8 }
                  : {
                      pathLength: [0, 1, 1],
                      opacity: [0.25, 0.9, 0.25],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 3.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      times: [0, 0.75, 1],
                    }
              }
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative z-10 mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-brand-teal-dark shadow-sm backdrop-blur-sm dark:border-teal-800 dark:bg-slate-800/90 dark:text-teal-300 sm:text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-brand-teal dark:bg-teal-400" />
          AI Medical Report Explainer
        </motion.div>

        {/* Staggered word-by-word headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-[3.35rem] md:leading-[1.15]"
        >
          {HEADLINE_WORDS.map((word, index) => {
            const isHighlight = word === '30' || word === 'seconds.';
            return (
              <motion.span
                key={`${word}-${index}`}
                variants={wordVariants}
                className={`inline-block ${isHighlight ? 'text-brand-teal dark:text-teal-400' : ''}`}
              >
                {word}
                {index < HEADLINE_WORDS.length - 1 ? '\u00A0' : ''}
              </motion.span>
            );
          })}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.35 }}
          className="relative z-10 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
        >
          Turn confusing lab numbers into clear, caring explanations in plain language — plus
          smart questions to ask your doctor.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.42 }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            onClick={handleScrollToUpload}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-brand-teal px-7 py-4 text-base font-semibold text-white shadow-soft transition-colors hover:bg-brand-teal-dark focus:outline-none focus:ring-4 focus:ring-teal-500/25"
          >
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-140%', opacity: 0 }}
                animate={{ x: ['-140%', '180%'], opacity: [0, 0.45, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 2.4,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              />
            )}
            <span className="relative z-10">Upload Your Report</span>
            <ArrowDown className="relative z-10 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </motion.button>

          {onTrySample && (
            <motion.button
              type="button"
              onClick={onTrySample}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-2xl border border-teal-200 bg-white px-5 py-4 text-sm font-semibold text-brand-teal-dark shadow-card transition-colors hover:bg-brand-mint-soft dark:border-teal-800 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700 sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-brand-teal dark:text-teal-400" aria-hidden="true" />
              <span>Try sample report</span>
            </motion.button>
          )}
        </motion.div>

        {/* Three trust chips fading up */}
        <motion.div
          variants={chipContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {TRUST_CHIPS.map(({ label, icon: Icon }) => (
            <motion.div
              key={label}
              variants={chipVariants}
              className="inline-flex items-center gap-2 rounded-2xl border border-teal-100 bg-white/95 px-4 py-2 text-xs font-medium text-slate-700 shadow-card transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800/95 dark:text-slate-200 sm:text-sm"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-teal-300">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Globe2, Lock, Sparkles, Stethoscope } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import Button from './ui/Button';
import GradientText from './ui/GradientText';
import TiltCard from './ui/TiltCard';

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
      delayChildren: 0.12,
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
      delayChildren: 0.48,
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

export default function Hero({ onTrySample, onScrollToUpload }) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const onVisChange = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisChange);

    let observer;
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(sectionRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisChange);
      observer?.disconnect();
    };
  }, []);

  const ecgActive = !prefersReducedMotion && inView && !tabHidden;

  const handleScrollToUpload = () => {
    if (onScrollToUpload) {
      onScrollToUpload();
    } else {
      document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24"
    >
      <div className="relative mx-auto max-w-4xl text-center">
        {/* Animated ECG / Heartbeat SVG line (pauses when off-screen or tab hidden) */}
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
              stroke="url(#ecg-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={ecgActive ? { pathLength: 0, opacity: 0.3 } : { pathLength: 1, opacity: 0.7 }}
              animate={
                ecgActive
                  ? {
                      pathLength: [0, 1, 1],
                      opacity: [0.25, 0.9, 0.25],
                    }
                  : { pathLength: 1, opacity: 0.7 }
              }
              transition={
                ecgActive
                  ? {
                      duration: 3.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      times: [0, 0.75, 1],
                    }
                  : { duration: 0 }
              }
            />
            <defs>
              <linearGradient id="ecg-gradient" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4f46e5" />
                <stop offset="0.55" stopColor="#7c3aed" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.08 }}
          className="aurora-card relative z-10 mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-indigo-700 backdrop-blur-sm dark:text-cyan-300 sm:text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400" />
          AI Medical Report Explainer
        </motion.div>

        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-5xl md:text-[3.4rem] md:leading-[1.15]"
        >
          {HEADLINE_WORDS.map((word, index) => {
            const isHighlight = word === '30' || word === 'seconds.';
            return (
              <motion.span
                key={`${word}-${index}`}
                variants={wordVariants}
                className="inline-block"
              >
                {isHighlight ? <GradientText>{word}</GradientText> : word}
                {index < HEADLINE_WORDS.length - 1 ? '\u00A0' : ''}
              </motion.span>
            );
          })}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.35 }}
          className="relative z-10 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          Turn confusing lab numbers into clear, caring explanations in plain language — plus
          smart questions to ask your doctor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.42 }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton
            type="button"
            onClick={handleScrollToUpload}
            className="brand-gradient group rounded-2xl px-7 py-4 text-base font-semibold text-white shadow-soft transition-all hover:brightness-110 dark:shadow-glow-indigo"
          >
            <span>Upload Your Report</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </MagneticButton>

          {onTrySample && (
            <Button variant="secondary" size="lg" onClick={onTrySample}>
              <Sparkles className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
              <span>Try sample report</span>
            </Button>
          )}
        </motion.div>

        <motion.div
          variants={chipContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {TRUST_CHIPS.map(({ label, icon: Icon }) => (
            <motion.div key={label} variants={chipVariants}>
              <TiltCard maxTilt={3} className="px-4 py-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text)] sm:text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

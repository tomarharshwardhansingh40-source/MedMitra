import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Globe2, Lock, Sparkles, Stethoscope } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import Button from './ui/Button';
import Badge from './ui/Badge';
import GradientText from './ui/GradientText';
import TiltCard from './ui/TiltCard';

const HEADLINE_LINES = [
  { text: 'Understand your', gradient: false },
  { text: 'medical report in', gradient: false },
  { text: '30 seconds.', gradient: true },
];

const TRUST_CHIPS = [
  { label: 'Hindi + 6 Languages', icon: Globe2 },
  { label: 'Never stored', icon: Lock },
  { label: 'Not a diagnosis', icon: Stethoscope },
];

const lineContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.1,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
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
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxLeftX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const parallaxLeftY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const onVisChange = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisChange);

    const fine =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setIsDesktopPointer(fine);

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

  const handleMouseMove = (e) => {
    if (!isDesktopPointer || prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 18);
    mouseY.set(ny * 14);
  };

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
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20"
    >
      <div className="relative mx-auto max-w-5xl text-center">
        {/* Two floating glass "result" cards with mouse-parallax (desktop only, limited hero blur) */}
        <motion.div
          aria-hidden="true"
          style={isDesktopPointer && !prefersReducedMotion ? { x: parallaxLeftX, y: parallaxLeftY } : undefined}
          className="pointer-events-none absolute -left-2 top-10 hidden w-52 rounded-2xl border border-[var(--border)] bg-white/75 p-3.5 text-left shadow-card backdrop-blur-md dark:bg-white/10 lg:block"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[var(--text)]">Hemoglobin</span>
            <Badge tone="warning">Low</Badge>
          </div>
          <p className="mt-1 text-base font-extrabold text-[var(--text)]">11.4 g/dL</p>
          <p className="mt-0.5 text-[10px] text-[var(--muted)]">Ref: 12.0 – 15.5</p>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={
            isDesktopPointer && !prefersReducedMotion
              ? { x: parallaxLeftX, y: parallaxLeftY }
              : undefined
          }
          className="pointer-events-none absolute -right-2 bottom-10 hidden w-52 rounded-2xl border border-[var(--border)] bg-white/75 p-3.5 text-left shadow-card backdrop-blur-md dark:bg-white/10 lg:block"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[var(--text)]">HDL Cholesterol</span>
            <Badge tone="normal">Normal</Badge>
          </div>
          <p className="mt-1 text-base font-extrabold text-[var(--text)]">46 mg/dL</p>
          <p className="mt-0.5 text-[10px] text-[var(--muted)]">Ref: &gt; 40 mg/dL</p>
        </motion.div>

        {/* Drawing ECG Line behind headline */}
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
          transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.06 }}
          className="aurora-card relative z-10 mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:text-cyan-300 sm:text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400" />
          AI Medical Report Explainer
        </motion.div>

        {/* Split-text headline revealing line by line */}
        <motion.h1
          variants={lineContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-5xl md:text-[3.45rem] md:leading-[1.12]"
        >
          {HEADLINE_LINES.map((line) => (
            <motion.span key={line.text} variants={lineVariants} className="block">
              {line.gradient ? (
                <GradientText animateShift>{line.text}</GradientText>
              ) : (
                line.text
              )}
            </motion.span>
          ))}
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
            <span>Analyze Your Report</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>

          {onTrySample && (
            <Button variant="secondary" size="lg" onClick={onTrySample}>
              <Sparkles className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
              <span>Try sample report</span>
            </Button>
          )}
        </motion.div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {TRUST_CHIPS.map(({ label, icon: Icon }) => (
            <TiltCard key={label} maxTilt={3} className="px-4 py-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text)] sm:text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

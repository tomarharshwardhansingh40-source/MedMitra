import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-brand-teal via-brand-emerald to-brand-violet dark:from-brand-neon-teal dark:via-emerald-400 dark:to-brand-violet-light"
    />
  );
}

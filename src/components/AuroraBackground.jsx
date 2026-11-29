import { motion, useReducedMotion } from 'framer-motion';

export default function AuroraBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle dotted grid overlay fading at edges */}
      <div className="aurora-grid absolute inset-0" />

      {/* Blob 1: Teal */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 36, -18, 0], y: [0, -28, 16, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-28 -top-24 h-80 w-80 rounded-full bg-teal-300/35 blur-3xl dark:bg-teal-500/15 sm:h-[28rem] sm:w-[28rem]"
      />

      {/* Blob 2: Emerald */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -32, 22, 0], y: [0, 34, -20, 0], scale: [1, 0.94, 1.07, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/12 sm:h-[26rem] sm:w-[26rem]"
      />

      {/* Blob 3: Violet + Coral hint */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 28, -28, 0], y: [0, -24, 24, 0], scale: [1, 1.05, 0.95, 1] }
        }
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-violet-300/25 blur-3xl dark:bg-violet-500/15 sm:h-[24rem] sm:w-[24rem]"
      />
    </div>
  );
}

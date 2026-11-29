import { motion, useReducedMotion } from 'framer-motion';

export default function GradientText({ children, className = '', animateShift = false }) {
  const prefersReducedMotion = useReducedMotion();

  if (animateShift && !prefersReducedMotion) {
    return (
      <motion.span
        animate={{ opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#06b6d4] bg-clip-text text-transparent dark:from-[#818cf8] dark:via-[#a78bfa] dark:to-[#22d3ee] ${className}`}
      >
        {children}
      </motion.span>
    );
  }

  return (
    <span
      className={`bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#06b6d4] bg-clip-text text-transparent dark:from-[#818cf8] dark:via-[#a78bfa] dark:to-[#22d3ee] ${className}`}
    >
      {children}
    </span>
  );
}

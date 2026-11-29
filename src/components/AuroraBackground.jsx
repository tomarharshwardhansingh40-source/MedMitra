import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function AuroraBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const onVisChange = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  const shouldAnimate = !prefersReducedMotion && !tabHidden;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="aurora-grid absolute inset-0" />

      {/* Max 2 infinite background animations, paused when tab is hidden */}
      <motion.div
        animate={
          shouldAnimate
            ? { x: [0, 32, -16, 0], y: [0, -24, 14, 0] }
            : undefined
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-28 -top-24 h-80 w-80 rounded-full bg-teal-300/35 blur-3xl dark:bg-teal-500/15 sm:h-[26rem] sm:w-[26rem]"
      />

      <motion.div
        animate={
          shouldAnimate
            ? { x: [0, -28, 18, 0], y: [0, 28, -18, 0] }
            : undefined
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl dark:bg-violet-500/15 sm:h-[24rem] sm:w-[24rem]"
      />
    </div>
  );
}

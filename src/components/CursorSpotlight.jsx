import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const x = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const y = useSpring(mouseY, { stiffness: 260, damping: 28 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktopPointer) return;

    setEnabled(true);
    const onMove = (e) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.11)_0%,rgba(124,58,237,0.05)_42%,transparent_70%)] opacity-80 dark:bg-[radial-gradient(circle,rgba(45,212,191,0.12)_0%,rgba(167,139,250,0.06)_45%,transparent_70%)]"
    />
  );
}

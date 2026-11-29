import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function RouteProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    setNavigating(true);
    const timer = setTimeout(() => setNavigating(false), 320);
    return () => clearTimeout(timer);
  }, [pathname, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {navigating && (
        <motion.div
          key={`nav-${pathname}`}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="brand-gradient pointer-events-none fixed left-0 right-0 top-0 z-50 h-0.5 origin-left"
        />
      )}
    </AnimatePresence>
  );
}

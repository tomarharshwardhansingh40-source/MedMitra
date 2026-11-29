import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktopPointer || !ref.current) return;

    const el = ref.current;
    const onMove = (e) => {
      el.style.setProperty('--spot-x', `${e.clientX - 220}px`);
      el.style.setProperty('--spot-y', `${e.clientY - 220}px`);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        '--spot-x': '-500px',
        '--spot-y': '-500px',
        transform: 'translate3d(var(--spot-x), var(--spot-y), 0)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-10 hidden h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.1)_0%,rgba(124,58,237,0.04)_42%,transparent_70%)] opacity-80 will-change-transform dark:bg-[radial-gradient(circle,rgba(45,212,191,0.11)_0%,rgba(167,139,250,0.05)_45%,transparent_70%)] md:block"
    />
  );
}

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function MagneticButton({
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  shine = true,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const [ripples, setRipples] = useState([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    rawX.set(Math.max(-10, Math.min(10, offsetX)));
    rawY.set(Math.max(-8, Math.min(8, offsetY)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleClick = (e) => {
    if (disabled) return;
    if (!prefersReducedMotion && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev.slice(-2),
        { id, cx: e.clientX - rect.left, cy: e.clientY - rect.top },
      ]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    }
    onClick?.(e);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      whileHover={!disabled && !prefersReducedMotion ? { y: -2 } : undefined}
      whileTap={!disabled && !prefersReducedMotion ? { scale: 0.97 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Shine sweep */}
      {shine && !disabled && !prefersReducedMotion && (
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

      {/* Click ripples (transform + opacity only) */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ left: r.cx - 18, top: r.cy - 18 }}
            className="pointer-events-none absolute h-9 w-9 rounded-full bg-white/60"
          />
        ))}
      </AnimatePresence>

      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

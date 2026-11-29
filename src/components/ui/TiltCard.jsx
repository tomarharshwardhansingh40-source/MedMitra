import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 4,
  disabled = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || disabled || typeof window === 'undefined') {
      setCanTilt(false);
      return;
    }
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(isFinePointer);
  }, [prefersReducedMotion, disabled]);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(0);
  const rawGlareY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const glareX = useSpring(rawGlareX, { stiffness: 240, damping: 26 });
  const glareY = useSpring(rawGlareY, { stiffness: 240, damping: 26 });

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawGlareX.set((px - 0.5) * 120);
    rawGlareY.set((py - 0.5) * 120);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareX.set(0);
    rawGlareY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={canTilt ? () => setHovered(true) : undefined}
      onMouseMove={canTilt ? handleMouseMove : undefined}
      onMouseLeave={canTilt ? handleMouseLeave : undefined}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      className={`glass-card relative overflow-hidden rounded-2xl shadow-card transition-colors duration-300 ${className}`}
    >
      {canTilt && (
        <motion.div
          aria-hidden="true"
          style={{ x: glareX, y: glareY }}
          animate={{ opacity: hovered ? 0.42 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute -inset-1/2 bg-[radial-gradient(circle,rgba(255,255,255,0.32)_0%,transparent_55%)] dark:bg-[radial-gradient(circle,rgba(45,212,191,0.16)_0%,transparent_55%)]"
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

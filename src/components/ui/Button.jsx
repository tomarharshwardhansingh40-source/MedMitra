import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VARIANTS = {
  primary:
    'brand-gradient text-white shadow-soft hover:brightness-110 dark:shadow-glow-indigo',
  secondary:
    'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-card hover:border-indigo-300 dark:hover:border-cyan-400/50',
  ghost:
    'bg-transparent text-[var(--muted)] hover:bg-indigo-50/70 hover:text-[var(--primary)] dark:hover:bg-white/10 dark:hover:text-[#e6e8ff]',
};

const SIZES = {
  sm: 'min-h-[44px] px-3.5 py-2 text-xs rounded-xl',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-2xl',
  lg: 'min-h-[48px] px-7 py-3.5 text-base rounded-2xl',
};

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    type = 'button',
    children,
    ...props
  },
  ref
) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      whileHover={!disabled && !prefersReducedMotion ? { y: -1 } : undefined}
      whileTap={!disabled && !prefersReducedMotion ? { scale: 0.97 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
});

export default Button;

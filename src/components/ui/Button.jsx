import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VARIANTS = {
  primary:
    'brand-gradient text-white shadow-soft hover:brightness-105',
  secondary:
    'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-slate-100/70 dark:hover:bg-white/[0.06]',
  ghost:
    'bg-transparent text-[var(--muted)] hover:bg-slate-100/70 hover:text-[var(--text)] dark:hover:bg-white/[0.06] dark:hover:text-[var(--text)]',
};

const SIZES = {
  sm: 'min-h-[44px] px-3.5 py-2 text-xs rounded-xl',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-xl',
  lg: 'min-h-[44px] px-6 py-3 text-sm sm:text-base rounded-xl',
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
      whileTap={!disabled && !prefersReducedMotion ? { scale: 0.98 } : undefined}
      transition={{ duration: 0.15 }}
      className={`inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
});

export default Button;

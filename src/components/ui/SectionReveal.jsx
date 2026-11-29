import { motion, useReducedMotion } from 'framer-motion';

export default function SectionReveal({ children, className = '', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

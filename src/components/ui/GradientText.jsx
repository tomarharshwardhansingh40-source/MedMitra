export default function GradientText({ children, className = '' }) {
  return (
    <span
      className={`bg-gradient-to-r from-brand-teal via-brand-emerald to-brand-violet bg-clip-text text-transparent dark:from-brand-neon-teal dark:via-emerald-300 dark:to-brand-violet-light ${className}`}
    >
      {children}
    </span>
  );
}

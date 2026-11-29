export default function GradientText({ children, className = '' }) {
  return (
    <span
      className={`bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#06b6d4] bg-clip-text text-transparent dark:from-[#818cf8] dark:via-[#a78bfa] dark:to-[#22d3ee] ${className}`}
    >
      {children}
    </span>
  );
}

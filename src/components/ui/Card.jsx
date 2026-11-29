export default function Card({ children, className = '', padding = 'p-5 sm:p-6' }) {
  return (
    <div
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

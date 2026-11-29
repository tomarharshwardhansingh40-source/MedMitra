export default function Card({ children, className = '', padding = 'p-5 sm:p-6' }) {
  return (
    <div
      className={`aurora-card rounded-2xl transition-all duration-300 hover:-translate-y-0.5 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

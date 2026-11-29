export default function Card({ children, className = '', padding = 'p-5 sm:p-6' }) {
  return (
    <div
      className={`aurora-card rounded-2xl transition-colors duration-300 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

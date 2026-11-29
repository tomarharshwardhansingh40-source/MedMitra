export default function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={className}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-cyan-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-2xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">{subtitle}</p>
      )}
    </div>
  );
}

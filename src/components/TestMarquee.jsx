const TESTS = [
  'Hemoglobin (Hb)',
  'LDL Cholesterol',
  'TSH (Thyroid)',
  'HbA1c',
  'Vitamin D',
  'Triglycerides',
  'Serum Creatinine',
  'ALT (SGPT)',
  'Platelet Count',
  'Vitamin B12',
  'Fasting Glucose',
  'Ferritin',
];

export default function TestMarquee() {
  const items = [...TESTS, ...TESTS];

  return (
    <div
      aria-label="Supported lab tests"
      className="marquee-group relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-3.5"
    >
      <div className="marquee-track items-center gap-3 px-4">
        {items.map((test, idx) => (
          <span
            key={`${test}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-indigo-50/50 px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] dark:bg-white/5"
          >
            <span className="brand-gradient h-1.5 w-1.5 rounded-full" />
            <span>{test}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

import { Info } from 'lucide-react';

export default function DisclaimerBar() {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className="sticky bottom-[58px] z-30 border-t border-[var(--border)] bg-[var(--bg)]/95 px-3 py-2 text-center text-[11px] font-medium text-[var(--muted)] transition-colors duration-300 sm:px-6 sm:text-xs md:bottom-0"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
        <span>
          Educational information only. Not a medical diagnosis. Consult a qualified doctor.
        </span>
      </div>
    </div>
  );
}

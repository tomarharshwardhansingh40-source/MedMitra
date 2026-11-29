import { Info } from 'lucide-react';

export default function DisclaimerBar() {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className="sticky bottom-0 z-40 border-t border-teal-200/80 bg-brand-mint-soft/90 px-3 py-2 text-center text-[11px] font-medium text-teal-950 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#06141b]/90 dark:text-brand-neon-teal sm:px-6 sm:text-xs"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-brand-teal dark:text-teal-400" aria-hidden="true" />
        <span>
          Educational information only. Not a medical diagnosis. Consult a qualified doctor.
        </span>
      </div>
    </div>
  );
}

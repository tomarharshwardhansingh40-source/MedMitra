import { Info } from 'lucide-react';

export default function DisclaimerBar() {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className="sticky bottom-0 z-40 border-t border-teal-200/80 bg-brand-mint-soft/95 px-3 py-2 text-center text-[11px] font-medium text-teal-950 backdrop-blur-md sm:px-6 sm:text-xs"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-brand-teal" aria-hidden="true" />
        <span>
          Educational information only. Not a medical diagnosis. Consult a qualified doctor.
        </span>
      </div>
    </div>
  );
}

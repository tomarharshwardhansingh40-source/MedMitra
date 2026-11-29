import { Info } from 'lucide-react';

export default function StickyDisclaimer() {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className="sticky bottom-0 z-40 border-t border-teal-200/80 bg-brand-mint-soft/95 px-4 py-2 text-center backdrop-blur-md"
    >
      <p className="mx-auto flex max-w-4xl items-center justify-center gap-1.5 text-[11px] font-medium text-brand-teal-dark sm:text-xs">
        <Info className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
        <span>
          Educational information only. Not a medical diagnosis. Consult a qualified doctor.
        </span>
      </p>
    </div>
  );
}

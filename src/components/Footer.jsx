import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-dark">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">ReportSaathi</p>
            <p className="text-xs text-slate-500">Plain-language medical report companion</p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Built for clarity &amp; patient awareness · Reports are processed privately and never stored.
        </p>
      </div>
    </footer>
  );
}

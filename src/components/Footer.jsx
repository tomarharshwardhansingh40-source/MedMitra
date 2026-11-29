import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-teal-100/80 bg-white/75 px-4 py-8 transition-colors duration-300 dark:border-white/10 dark:bg-[#06141b]/75 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-teal-300">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">ReportSaathi</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Plain-language medical report companion
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Built for clarity &amp; patient awareness · Reports are processed privately and never stored.
        </p>
      </div>
    </footer>
  );
}

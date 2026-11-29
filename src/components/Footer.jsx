import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-8 transition-colors duration-300 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-xl text-white">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--text)]">ReportSaathi</p>
            <p className="text-xs text-[var(--muted)]">
              Plain-language medical report companion
            </p>
          </div>
        </div>

        <p className="text-xs text-[var(--muted)]">
          Built for clarity &amp; patient awareness · Reports are processed privately and never stored.
        </p>
      </div>
    </footer>
  );
}

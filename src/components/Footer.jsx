import { Link } from 'react-router-dom';
import { Activity, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-8 transition-colors duration-200 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="brand-gradient flex h-7 w-7 items-center justify-center rounded-xl text-white">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-bold text-[var(--text)]">ReportSaathi</span>
          </Link>
          <p className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <Lock className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            <span>Never stored · Processed in memory · Educational information only</span>
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--muted)]">
          <Link to="/analyze" className="hover:text-[var(--text)]">Analyze</Link>
          <Link to="/how-it-works" className="hover:text-[var(--text)]">How it works</Link>
          <Link to="/features" className="hover:text-[var(--text)]">Features</Link>
          <Link to="/learn" className="hover:text-[var(--text)]">Learn</Link>
          <Link to="/faq" className="hover:text-[var(--text)]">FAQ</Link>
          <Link to="/about" className="hover:text-[var(--text)]">Privacy</Link>
          <Link to="/contact" className="hover:text-[var(--text)]">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { Activity, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-10 transition-colors duration-300 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-xl text-white">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-extrabold text-[var(--text)]">ReportSaathi</span>
          </Link>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Plain-language medical report explanations for patients and families across India.
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Never stored · Processed in memory
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
            Product
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[var(--muted)]">
            <li><Link to="/analyze" className="hover:text-[var(--primary)]">Analyze Report</Link></li>
            <li><Link to="/how-it-works" className="hover:text-[var(--primary)]">How It Works</Link></li>
            <li><Link to="/features" className="hover:text-[var(--primary)]">Features</Link></li>
            <li><Link to="/history" className="hover:text-[var(--primary)]">Session History</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
            Resources
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[var(--muted)]">
            <li><Link to="/learn" className="hover:text-[var(--primary)]">Health Glossary</Link></li>
            <li><Link to="/faq" className="hover:text-[var(--primary)]">FAQ</Link></li>
            <li><Link to="/about" className="hover:text-[var(--primary)]">About &amp; Privacy</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--primary)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
            Medical Disclaimer
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            Educational information only. Not a medical diagnosis or prescription. Always consult
            a qualified doctor for medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

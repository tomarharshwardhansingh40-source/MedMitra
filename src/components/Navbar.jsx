import { motion } from 'framer-motion';
import { Activity, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="sticky top-0 z-30 border-b border-teal-100/80 bg-white/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-teal text-white shadow-sm">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Report<span className="text-brand-teal">Saathi</span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-mint-soft px-3 py-1 text-xs font-medium text-teal-800 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
            Private &amp; Instant
          </span>
          <button
            type="button"
            onClick={scrollToUpload}
            className="rounded-xl bg-brand-teal px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark sm:text-sm"
          >
            Explain Report
          </button>
        </div>
      </div>
    </motion.header>
  );
}

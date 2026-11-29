import { Link } from 'react-router-dom';
import { Cpu, Lock, ShieldAlert, Sparkles, Stethoscope, UploadCloud } from 'lucide-react';
import Button from '../components/ui/Button';

const WALKTHROUGH = [
  {
    icon: UploadCloud,
    title: '01 · Upload & optimize in browser',
    desc: 'Photos are resized client-side under 1 MB (or PDFs read directly) so uploads stay fast on mobile.',
  },
  {
    icon: Cpu,
    title: '02 · Fast core extraction',
    desc: 'Reads every printed lab marker and reference range and highlights Normal, Low, High, or Critical values.',
  },
  {
    icon: Sparkles,
    title: '03 · Personalized health & diet context',
    desc: 'Maps body systems, Indian meal suggestions, and follow-up test reminders in plain language.',
  },
  {
    icon: Stethoscope,
    title: '04 · Doctor visit preparation',
    desc: 'Prepare 5 focused questions, ask Saathi follow-up questions, or export a clean summary.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-24">
      <div className="border-b border-[var(--border)] pb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
          Process
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          How ReportSaathi works
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Designed for speed, plain-language clarity, and patient privacy.
        </p>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {WALKTHROUGH.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3.5">
            <Icon
              className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-cyan-400"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-base font-bold text-[var(--text)]">{title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-x-12 gap-y-8 border-t border-[var(--border)] pt-10 sm:grid-cols-2">
        <div className="flex items-start gap-3.5">
          <Lock
            className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-cyan-400"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-bold text-[var(--text)]">Zero-storage privacy</h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              Reports stay in memory only — never written to disk, never saved to a database or localStorage.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-status-attention"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-bold text-[var(--text)]">Medical safety guardrails</h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              Educational explanations only — never diagnoses or prescriptions, with 108 / 112 alerts for critical readings.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Link to="/analyze">
          <Button size="lg">Analyze your report</Button>
        </Link>
      </div>
    </div>
  );
}

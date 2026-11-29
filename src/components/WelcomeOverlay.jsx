import { Globe2, Lock, Sparkles, UploadCloud } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import Badge from './ui/Badge';

const STEPS = [
  {
    step: '1',
    title: 'Upload or try a sample',
    desc: 'Drop a lab photo or PDF, or load our instant sample report.',
    Icon: UploadCloud,
  },
  {
    step: '2',
    title: 'Pick your language',
    desc: 'English, Hindi, Hinglish, Marathi, Tamil, Bengali, or Gujarati.',
    Icon: Globe2,
  },
  {
    step: '3',
    title: 'Get clear answers',
    desc: 'See test ranges, diet tips, and smart questions for your doctor.',
    Icon: Sparkles,
  },
];

export default function WelcomeOverlay({ open, onClose, onTrySample }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabelledBy="welcome-title"
      closeLabel="Close welcome guide"
    >
      <Badge tone="brand">Welcome to ReportSaathi</Badge>

      <h2
        id="welcome-title"
        className="mt-3 text-xl font-extrabold text-[var(--text)] sm:text-2xl"
      >
        Understand your lab report in 30 seconds
      </h2>

      <div className="mt-5 space-y-3">
        {STEPS.map(({ step, title, desc, Icon }) => (
          <div
            key={step}
            className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-3 dark:bg-white/5"
          >
            <span className="brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-[var(--text)] sm:text-sm">
                {step}. {title}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-2.5 text-xs font-medium text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-[#e6e8ff]">
        <Lock className="h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
        <span>
          Privacy promise: Reports are processed in memory only and never stored.
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
        <Button variant="secondary" size="sm" onClick={onTrySample}>
          Try sample report
        </Button>
        <Button variant="primary" size="md" onClick={onClose}>
          Get started
        </Button>
      </div>
    </Modal>
  );
}

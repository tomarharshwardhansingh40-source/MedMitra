import { Link } from 'react-router-dom';
import { HeartHandshake, Lock, ShieldAlert } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeading
        eyebrow="About ReportSaathi"
        title="Making medical reports clear for every family"
        subtitle="Patients deserve to understand their own lab numbers without medical jargon."
      />

      <Card className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[var(--text)]">Our Mission</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              Lab reports are often filled with abbreviations and ranges that feel overwhelming.
              ReportSaathi translates them into plain, calm language across 7 Indian languages so
              you walk into your doctor’s office informed and prepared.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-[var(--border)] pt-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[var(--text)]">Privacy Promise</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              Your images, PDFs, and test values are processed in memory and never stored in a
              database, disk, or browser localStorage.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-[var(--border)] pt-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-status-attention-bg text-status-attention">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[var(--text)]">Educational Disclaimer</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              ReportSaathi provides educational explanations only. It is not a medical diagnosis,
              does not prescribe medicines, and never replaces a qualified physician.
            </p>
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Link to="/analyze">
          <Button>Analyze a report</Button>
        </Link>
        <Link to="/contact">
          <Button variant="secondary">Contact us</Button>
        </Link>
      </div>
    </div>
  );
}

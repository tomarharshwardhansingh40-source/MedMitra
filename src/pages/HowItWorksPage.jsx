import { Link } from 'react-router-dom';
import { Cpu, Lock, ShieldAlert, Sparkles, Stethoscope, UploadCloud } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

const WALKTHROUGH = [
  {
    step: '01',
    icon: UploadCloud,
    title: 'Upload & browser-side optimization',
    desc: 'Your photo is downscaled in the browser (max 1600px JPEG under 1 MB) or PDF is read securely so uploads stay fast even on mobile networks.',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Fast core extraction',
    desc: 'ReportSaathi extracts every printed test value and reference range cleanly, color-coding Normal, Low, High, and Critical readings immediately.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Personalized insights & Indian diet guide',
    desc: 'In the background, it maps affected body systems, builds a vegetarian-friendly Indian meal plan, and highlights follow-up timelines.',
  },
  {
    step: '04',
    icon: Stethoscope,
    title: 'Prepare for your doctor visit',
    desc: 'Save 5 tailored questions, export a clean PDF, read aloud in Hindi or regional languages, or ask follow-up questions in chat.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeading
        eyebrow="4-Step Walkthrough"
        title="How ReportSaathi works"
        subtitle="Built for speed, clarity, and patient privacy."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {WALKTHROUGH.map(({ step, icon: Icon, title, desc }) => (
          <Card key={step}>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="brand-gradient rounded-full px-3 py-1 text-xs font-extrabold text-white">
                Step {step}
              </span>
            </div>
            <h3 className="mt-4 text-base font-bold text-[var(--text)]">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">{desc}</p>
          </Card>
        ))}
      </div>

      {/* Privacy & Safety Section */}
      <Card className="rounded-3xl" padding="p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[var(--text)]">Zero-Storage Privacy</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                Files are never written to disk, never saved in a database, and never stored in
                localStorage. Session history stays strictly in memory until you close your tab.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-status-attention-bg text-status-attention">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[var(--text)]">Medical Safety Guardrails</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                ReportSaathi never diagnoses diseases or prescribes medications or dosages. Critical
                values trigger urgent guidance and quick emergency dial links (108 / 112).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Link to="/analyze">
            <Button>Try it with your report</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

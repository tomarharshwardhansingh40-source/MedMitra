import { Link } from 'react-router-dom';
import {
  Activity,
  GitCompare,
  Globe2,
  HeartPulse,
  PhoneCall,
  Share2,
  Stethoscope,
  UtensilsCrossed,
  Volume2,
} from 'lucide-react';
import Button from '../components/ui/Button';

const ALL_FEATURES = [
  {
    icon: Globe2,
    title: '7 Indian languages',
    desc: 'Read clear summaries and Q&A in English, Hindi, Hinglish, Marathi, Tamil, Bengali, or Gujarati.',
  },
  {
    icon: Activity,
    title: 'Color-coded values & range bars',
    desc: 'Spot Normal, Low, High, and Critical markers at a glance on clean inline range bars.',
  },
  {
    icon: Stethoscope,
    title: 'Doctor questions & PDF export',
    desc: 'Get 5 focused questions tailored to your report and export a clean visit sheet.',
  },
  {
    icon: Volume2,
    title: 'Read aloud & voice input',
    desc: 'Listen to your summary and ask Saathi follow-up questions with your microphone.',
  },
  {
    icon: GitCompare,
    title: 'Compare past reports',
    desc: 'Place an earlier report alongside your new one to spot what improved or changed.',
  },
  {
    icon: Share2,
    title: 'WhatsApp & clean print',
    desc: 'Share a plain-language overview with family or print a tidy sheet without clutter.',
  },
  {
    icon: HeartPulse,
    title: 'Body systems overview',
    desc: 'See how values map across Heart, Blood, Liver, Kidney, Thyroid, and Metabolic systems.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Indian vegetarian diet guide',
    desc: 'Practical foods to focus on, foods to limit, and simple home-cooked meal ideas.',
  },
  {
    icon: PhoneCall,
    title: 'Urgent value guidance',
    desc: 'Critical findings surface a clear alert with quick emergency dial links (108 / 112).',
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
            Capabilities
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Everything inside ReportSaathi
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Calm, practical tools built for patients, caregivers, and everyday health literacy.
          </p>
        </div>
        <Link to="/analyze">
          <Button>Analyze a report</Button>
        </Link>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_FEATURES.map(({ icon: Icon, title, desc }) => (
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
    </div>
  );
}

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
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

const ALL_FEATURES = [
  {
    icon: Globe2,
    title: '7 Indian Languages',
    desc: 'Generate explanations and Q&A in English, Hindi, Hinglish, Marathi, Tamil, Bengali, and Gujarati.',
  },
  {
    icon: Activity,
    title: 'Color-Coded Values & Range Bars',
    desc: 'Each lab test shows Normal (green), Low/High (amber), or Critical (red) badges with an animated range marker.',
  },
  {
    icon: Stethoscope,
    title: 'Doctor Questions & PDF Export',
    desc: 'Get 5 focused questions tailored to your report, copy them in one tap, or download a formatted PDF.',
  },
  {
    icon: Volume2,
    title: 'Read Aloud & Voice Chat',
    desc: 'Listen with live word highlights (hi-IN for Hindi) and ask follow-up questions with your microphone.',
  },
  {
    icon: GitCompare,
    title: 'Compare Older Reports',
    desc: 'Upload a previous report or pick one from your session to see directional arrows for improved or worsened markers.',
  },
  {
    icon: Share2,
    title: 'WhatsApp, Web Share & Print',
    desc: 'Share a clean summary on WhatsApp, trigger native share, or print a clutter-free report summary.',
  },
  {
    icon: HeartPulse,
    title: 'Interactive Body Systems Map',
    desc: 'Inspect glowing organ hotspots (Heart, Liver, Kidney, Thyroid, Blood, Pancreas) and click to filter tests.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Indian Vegetarian Diet Planner',
    desc: 'Practical "Eat more", "Limit", and morning-to-night Indian meal suggestions tailored to your values.',
  },
  {
    icon: PhoneCall,
    title: 'Emergency Alert Card',
    desc: 'When critical values appear, an urgent banner highlights Call 108 and Call 112 actions right away.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Capabilities"
          title="Everything inside ReportSaathi"
          subtitle="Thoughtful features designed for patients, caregivers, and everyday health literacy."
        />
        <Link to="/analyze">
          <Button>Analyze a report</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_FEATURES.map(({ icon: Icon, title, desc }) => (
          <Card key={title}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-[var(--text)]">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">{desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  GitCompare,
  Globe2,
  HeartPulse,
  Lock,
  MessageSquareText,
  Share2,
  Sparkles,
  Stethoscope,
  Users,
  Volume2,
} from 'lucide-react';
import Hero from '../components/Hero';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import SectionReveal from '../components/ui/SectionReveal';
import { FAQ_ITEMS } from '../data/learnGlossary';
import { useReport } from '../context/ReportContext';

const STEPS_PREVIEW = [
  { step: '01', title: 'Upload photo or PDF', desc: 'Resized under 1 MB right in your browser for speed.' },
  { step: '02', title: 'Choose your language', desc: 'English, Hindi, Hinglish, Marathi, Tamil, Bengali, or Gujarati.' },
  { step: '03', title: 'See plain explanations', desc: 'Color-coded ranges, organ map, diet tips, and doctor questions.' },
];

const FEATURE_HIGHLIGHTS = [
  { icon: Globe2, title: '7 Indian Languages', desc: 'Read summaries and chat in the language your family prefers.' },
  { icon: Activity, title: 'Visual Range Bars', desc: 'Spot Normal, Low, High, and Critical values at a glance.' },
  { icon: Stethoscope, title: '5 Doctor Questions', desc: 'Copy or export a clean PDF summary before your clinic visit.' },
  { icon: Volume2, title: 'Read Aloud & Voice', desc: 'Listen with word highlights or ask follow-up questions by voice.' },
  { icon: GitCompare, title: 'Compare Reports', desc: 'Track what improved or changed since your previous report.' },
  { icon: Share2, title: 'WhatsApp & Print', desc: 'Share plain-language summaries with family or print cleanly.' },
];

const WHO_ITS_FOR = [
  {
    role: 'Patients after lab tests',
    quote: 'Instead of panicking over unfamiliar medical terms while waiting for my appointment, I understood my CBC and sugar report in half a minute.',
    tag: 'Clarity before the visit',
  },
  {
    role: 'Caregivers & families',
    quote: 'Explaining my parents’ cholesterol report in Hindi and taking a printed list of 5 questions to the doctor made the consultation so much smoother.',
    tag: 'Hindi & regional support',
  },
  {
    role: 'Annual preventive checkups',
    quote: 'Comparing this year’s lipid numbers against last year’s report showed me exactly which habits worked.',
    tag: 'Track trends over time',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { loadSample, setWelcomeOpen } = useReport();

  const handleTrySample = () => {
    loadSample();
    navigate('/report');
  };

  return (
    <div>
      {/* Hero with CTA + Trust Strip inside */}
      <Hero
        onTrySample={handleTrySample}
        onScrollToUpload={() => navigate('/analyze')}
      />

      {/* Trust Strip */}
      <SectionReveal className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-card sm:grid-cols-3 sm:p-5">
          {[
            { icon: Lock, title: 'Never Stored', desc: 'Files live in memory only and disappear when you close the tab.' },
            { icon: Globe2, title: '7 Languages', desc: 'English, Hindi, Hinglish, Marathi, Tamil, Bengali, Gujarati.' },
            { icon: HeartPulse, title: 'Doctor-Visit Ready', desc: 'Built to prepare questions for your physician, not replace them.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl p-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[var(--text)]">{title}</p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* How it works preview */}
      <SectionReveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Simple 3-Step Flow"
            title="From confusing lab sheet to clear next steps"
            subtitle="Designed like the health apps you already trust."
          />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setWelcomeOpen(true)}>
              Quick tour
            </Button>
            <Link to="/how-it-works">
              <Button variant="secondary" size="sm">
                <span>Full walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS_PREVIEW.map((item) => (
            <Card key={item.step}>
              <span className="brand-gradient inline-flex rounded-xl px-2.5 py-1 text-xs font-extrabold text-white">
                Step {item.step}
              </span>
              <h3 className="mt-3 text-base font-bold text-[var(--text)]">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </SectionReveal>

      {/* Sample result preview */}
      <SectionReveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Card className="rounded-3xl" padding="p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <Badge tone="brand">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Live Interactive Preview
              </Badge>
              <h2 className="text-xl font-extrabold text-[var(--text)] sm:text-2xl">
                See what an explained report looks like
              </h2>
              <p className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                Explore a realistic CBC, Blood Sugar &amp; Lipid Profile breakdown — complete with
                color-coded range bars, Body Systems Map, Indian diet planner, and 5 doctor questions.
              </p>
              <Button onClick={handleTrySample}>
                <span>Open interactive sample report</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {[
                { name: 'Fasting Blood Glucose', val: '265 mg/dL', status: 'Critical', tone: 'critical' },
                { name: 'Hemoglobin (Hb)', val: '11.4 g/dL', status: 'Low', tone: 'warning' },
                { name: 'LDL Cholesterol', val: '142 mg/dL', status: 'High', tone: 'warning' },
                { name: 'HDL Cholesterol', val: '46 mg/dL', status: 'Normal', tone: 'normal' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="rounded-2xl border border-[var(--border)] bg-indigo-50/30 p-3.5 dark:bg-white/5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text)]">{row.name}</span>
                    <Badge tone={row.tone}>{row.status}</Badge>
                  </div>
                  <p className="mt-2 text-lg font-extrabold text-[var(--text)]">{row.val}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </SectionReveal>

      {/* Feature grid */}
      <SectionReveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Built for Real Patients"
            title="Everything you need after getting lab results"
          />
          <Link to="/features">
            <Button variant="secondary" size="sm">
              <span>Explore all features</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <Card key={title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-[var(--text)]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">{desc}</p>
            </Card>
          ))}
        </div>
      </SectionReveal>

      {/* Who it's for */}
      <SectionReveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <SectionHeading
          eyebrow="Who It’s For"
          title="Helpful across every kind of health checkup"
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {WHO_ITS_FOR.map((item) => (
            <Card key={item.role} className="flex flex-col justify-between">
              <div>
                <Badge tone="brand">{item.tag}</Badge>
                <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  “{item.quote}”
                </p>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs font-bold text-[var(--text)]">
                <Users className="h-4 w-4 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                {item.role}
              </p>
            </Card>
          ))}
        </div>
      </SectionReveal>

      {/* FAQ Preview */}
      <SectionReveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Common Questions"
            title="Privacy, accuracy & medical safety"
          />
          <Link to="/faq">
            <Button variant="secondary" size="sm">
              <span>View all 8 FAQs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FAQ_ITEMS.slice(0, 3).map((item) => (
            <Card key={item.q}>
              <h3 className="flex items-start gap-2 text-sm font-bold text-[var(--text)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                <span>{item.q}</span>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">{item.a}</p>
            </Card>
          ))}
        </div>
      </SectionReveal>

      {/* Final CTA */}
      <SectionReveal className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6">
        <div className="brand-gradient rounded-3xl p-7 text-center text-white shadow-soft sm:p-10">
          <MessageSquareText className="mx-auto h-8 w-8 opacity-90" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Ready to understand your report?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-indigo-100 sm:text-sm">
            Upload a lab photo or PDF for instant explanations — private, fast, and free to try.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/analyze"
              className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Analyze my report
            </Link>
            <button
              type="button"
              onClick={handleTrySample}
              className="rounded-2xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Try sample report
            </button>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}

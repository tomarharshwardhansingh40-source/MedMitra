import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  GitCompare,
  Globe2,
  Share2,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import Hero from '../components/Hero';
import ScrollStorySection from '../components/ScrollStorySection';
import Button from '../components/ui/Button';
import SectionReveal from '../components/ui/SectionReveal';
import { FAQ_ITEMS } from '../data/learnGlossary';
import { useReport } from '../context/ReportContext';

const FEATURE_HIGHLIGHTS = [
  {
    icon: Globe2,
    title: '7 Indian languages',
    desc: 'Read plain-language summaries and ask Saathi in English, Hindi, Hinglish, Marathi, Tamil, Bengali, or Gujarati.',
  },
  {
    icon: Activity,
    title: 'Visual range bars',
    desc: 'Spot Normal, Low, High, and Critical markers on clean inline range bars with no clutter.',
  },
  {
    icon: Stethoscope,
    title: '5 doctor questions',
    desc: 'Prepare focused questions tailored to your results and export a clean PDF for your visit.',
  },
  {
    icon: Volume2,
    title: 'Read aloud & voice chat',
    desc: 'Listen to your summary and ask Saathi follow-up questions using your voice.',
  },
  {
    icon: GitCompare,
    title: 'Compare past reports',
    desc: 'Place an earlier report side by side to see which numbers improved or changed.',
  },
  {
    icon: Share2,
    title: 'Share or print cleanly',
    desc: 'Send a clear summary to family on WhatsApp or print a tidy doctor-visit sheet.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { loadSample } = useReport();

  const handleTrySample = () => {
    loadSample();
    navigate('/report');
  };

  return (
    <div>
      <Hero
        onTrySample={handleTrySample}
        onScrollToUpload={() => navigate('/analyze')}
      />

      {/* 3-step section */}
      <ScrollStorySection />

      {/* Clean 2-column feature text list with small icons (no boxed cards) */}
      <SectionReveal className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-14 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
              Built for patients
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Everything you need after getting lab results
            </h2>
          </div>
          <Link to="/features">
            <Button variant="secondary" size="sm">
              <span>All features</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {FEATURE_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-cyan-400"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-[var(--text)]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* One FAQ preview */}
      <SectionReveal className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-14 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
              Common questions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Privacy, accuracy &amp; medical safety
            </h2>
          </div>
          <Link to="/faq">
            <Button variant="secondary" size="sm">
              <span>View all FAQs</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Link>
        </div>

        <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {FAQ_ITEMS.slice(0, 3).map((item) => (
            <div key={item.q} className="py-5">
              <h3 className="text-base font-bold text-[var(--text)]">{item.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* One calm final CTA */}
      <SectionReveal className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-14 text-center sm:px-6 lg:py-24">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          Ready to understand your report?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Upload a lab photo or PDF for clear explanations — private, processed in memory, and free to try.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" onClick={() => navigate('/analyze')}>
            <span>Analyze my report</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="secondary" size="lg" onClick={handleTrySample}>
            Try sample report
          </Button>
        </div>
      </SectionReveal>
    </div>
  );
}

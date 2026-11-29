import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { MessageCircle, Sparkles, UploadCloud } from 'lucide-react';
import Badge from './ui/Badge';
import Card from './ui/Card';

const STORY_STEPS = [
  {
    key: 'upload',
    step: '01',
    title: 'Upload',
    desc: 'Snap a photo or pick a PDF lab report. Your image is downscaled right in your browser so it sends in seconds.',
    Icon: UploadCloud,
    mockupTitle: 'Uploading CBC_Report.jpg',
    mockupBadge: '780 KB · Encrypted in transit',
    mockupBody: 'Processed in memory only — never written to disk or stored.',
    lines: ['Reading Hemoglobin (11.4 g/dL)', 'Checking LDL (142 mg/dL)', 'Comparing printed ranges'],
  },
  {
    key: 'understand',
    step: '02',
    title: 'Understand',
    desc: 'See color-coded Normal, Low, High, and Critical indicators, an interactive body systems map, and simple Indian diet tips.',
    Icon: Sparkles,
    mockupTitle: 'Plain-Language Breakdown',
    mockupBadge: 'Health Score: 74 / 100',
    mockupBody: 'Hemoglobin is mildly low (11.4 g/dL). LDL and triglycerides are mildly high.',
    lines: ['Heart: Watch (LDL 142 mg/dL)', 'Blood: Watch (Hb 11.4 g/dL)', 'Diet: Spinach, amla, oats, walnuts'],
  },
  {
    key: 'ask',
    step: '03',
    title: 'Ask your doctor',
    desc: 'Take 5 tailored questions, export a clean PDF visit sheet, or ask follow-up questions by voice in your language.',
    Icon: MessageCircle,
    mockupTitle: 'Doctor Visit Prep & Q&A',
    mockupBadge: '5 Questions Ready',
    mockupBody: '“Should I get a serum ferritin or vitamin B12 test to check why my hemoglobin is 11.4?”',
    lines: ['Copy all 5 questions', 'Download PDF summary', 'Ask follow-ups in Hindi or English'],
  },
];

export default function ScrollStorySection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  const stepProgress = useTransform(scrollYProgress, [0, 0.45, 0.85], [0, 1, 2]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  useMotionValueEvent(stepProgress, 'change', (latest) => {
    const next = Math.min(2, Math.max(0, Math.round(latest)));
    if (next !== activeIndex) setActiveIndex(next);
  });

  const activeStep = STORY_STEPS[activeIndex];
  const ActiveIcon = activeStep.Icon;

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-cyan-300">
          Interactive Walkthrough
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          Three steps from confusion to clarity
        </h2>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left: 3 Scroll Steps (clickable too) */}
        <div className="space-y-4 lg:col-span-6">
          {STORY_STEPS.map((item, idx) => {
            const active = idx === activeIndex;
            const Icon = item.Icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                  active
                    ? 'aurora-card border-indigo-400 shadow-soft dark:border-cyan-400/50'
                    : 'border-[var(--border)] bg-[var(--surface)] opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? 'brand-gradient text-white'
                        : 'bg-indigo-50 text-indigo-600 dark:bg-white/10 dark:text-cyan-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                      Step {item.step}
                    </span>
                    <h3 className="text-base font-extrabold text-[var(--text)]">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Sticky Phone / Browser Mockup */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <motion.div style={prefersReducedMotion ? undefined : { y: mockupY }}>
            <Card padding="p-5 sm:p-6" className="rounded-3xl">
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <Badge tone="brand">{activeStep.mockupBadge}</Badge>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.key}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="brand-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        Step {activeStep.step}
                      </p>
                      <h4 className="text-base font-extrabold text-[var(--text)]">
                        {activeStep.mockupTitle}
                      </h4>
                    </div>
                  </div>

                  <p className="rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-3.5 text-xs leading-relaxed text-[var(--text)] dark:bg-white/5 sm:text-sm">
                    {activeStep.mockupBody}
                  </p>

                  <ul className="space-y-2">
                    {activeStep.lines.map((line) => (
                      <li
                        key={line}
                        className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
                      >
                        <span className="brand-gradient h-2 w-2 rounded-full" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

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

const STORY_STEPS = [
  {
    key: 'upload',
    step: '01',
    title: 'Upload',
    desc: 'Take a photo or choose a PDF lab report. Images are resized right in your browser for fast uploads.',
    Icon: UploadCloud,
    mockupTitle: 'CBC_Report.jpg ready',
    mockupBadge: '780 KB · In memory',
    mockupBody: 'Processed in memory only — never written to disk or stored.',
    lines: ['Reading Hemoglobin (11.4 g/dL)', 'Checking LDL (142 mg/dL)', 'Matching printed reference ranges'],
  },
  {
    key: 'understand',
    step: '02',
    title: 'Understand',
    desc: 'See Normal, Low, High, and Critical indicators along with simple explanations and Indian diet context.',
    Icon: Sparkles,
    mockupTitle: 'Plain-language summary',
    mockupBadge: 'Health Score: 74 / 100',
    mockupBody: 'Hemoglobin is mildly low (11.4 g/dL). LDL cholesterol is mildly elevated.',
    lines: ['Heart: Watch (LDL 142 mg/dL)', 'Blood: Watch (Hb 11.4 g/dL)', 'Meals: Spinach, amla, oats, walnuts'],
  },
  {
    key: 'ask',
    step: '03',
    title: 'Ask your doctor',
    desc: 'Review 5 tailored doctor questions, ask Saathi follow-up questions in your language, or export a clean summary.',
    Icon: MessageCircle,
    mockupTitle: 'Doctor visit preparation',
    mockupBadge: '5 questions ready',
    mockupBody: '“Should I get a ferritin or B12 test to understand why my hemoglobin is 11.4?”',
    lines: ['Copy all 5 questions', 'Download clean PDF sheet', 'Ask Saathi in Hindi or English'],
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
  useMotionValueEvent(stepProgress, 'change', (latest) => {
    const next = Math.min(2, Math.max(0, Math.round(latest)));
    if (next !== activeIndex) setActiveIndex(next);
  });

  const activeStep = STORY_STEPS[activeIndex];
  const ActiveIcon = activeStep.Icon;

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mb-10 max-w-xl">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
          How it works
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          Three steps from report to clarity
        </h2>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-6">
          {STORY_STEPS.map((item, idx) => {
            const active = idx === activeIndex;
            const Icon = item.Icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full px-3 py-5 text-left transition-colors duration-200 ${
                  active ? 'bg-indigo-50/40 dark:bg-white/[0.03]' : 'hover:bg-slate-50/70 dark:hover:bg-white/[0.02]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <Icon
                    className={`mt-1 h-5 w-5 shrink-0 ${
                      active ? 'text-indigo-600 dark:text-cyan-400' : 'text-[var(--muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
                      Step {item.step}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="text-xs font-medium text-[var(--muted)]">Preview</span>
              <Badge tone="brand">{activeStep.mockupBadge}</Badge>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.key}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-cyan-400">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[var(--muted)]">
                      Step {activeStep.step}
                    </p>
                    <h4 className="text-base font-bold text-[var(--text)]">
                      {activeStep.mockupTitle}
                    </h4>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {activeStep.mockupBody}
                </p>

                <ul className="space-y-2 border-t border-[var(--border)] pt-3 text-sm text-[var(--text)]">
                  {activeStep.lines.map((line) => (
                    <li key={line} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-cyan-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

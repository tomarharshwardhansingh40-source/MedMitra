import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { AlertCircle, RotateCcw, Sparkles } from 'lucide-react';
import StatusBanner from './StatusBanner';
import StatsRow from './StatsRow';
import ParameterCard from './ParameterCard';
import ReadAloudButton from './ReadAloudButton';
import DoctorQuestions from './DoctorQuestions';
import LifestyleTabs from './LifestyleTabs';

const FILTER_TABS = ['All', 'Needs Attention', 'Normal'];

const dashboardContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const sectionItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 24,
    },
  },
};

export default function ResultsDashboard({ data, isMock, language, onReset }) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState('All');

  const parameters = data?.parameters || [];

  const allNormal = useMemo(
    () => parameters.length > 0 && parameters.every((p) => p.status === 'Normal'),
    [parameters]
  );

  useEffect(() => {
    if (!allNormal || prefersReducedMotion) return;
    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#0d9488', '#14b8a6', '#ccfbf1', '#16a34a'],
    });
  }, [allNormal, data, prefersReducedMotion]);

  const filteredParameters = useMemo(() => {
    if (filter === 'Normal') {
      return parameters.filter((p) => p.status === 'Normal');
    }
    if (filter === 'Needs Attention') {
      return parameters.filter((p) => p.status !== 'Normal');
    }
    return parameters;
  }, [parameters, filter]);

  return (
    <motion.div
      variants={dashboardContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Top bar with demo indicator + reset */}
      <motion.div
        variants={sectionItem}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-teal-900 dark:bg-teal-950 dark:text-teal-300">
            <Sparkles className="h-3.5 w-3.5 text-brand-teal dark:text-teal-400" aria-hidden="true" />
            Report Explained
          </span>
          {isMock && (
            <span className="rounded-full border border-teal-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Sample / Demo Mode
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs font-semibold text-brand-teal-dark shadow-sm transition-colors hover:bg-brand-mint-soft dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700 sm:text-sm"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Analyze Another Report
        </button>
      </motion.div>

      {/* 1. StatusBanner (+ urgentFlag card if urgent) */}
      <motion.div variants={sectionItem}>
        <StatusBanner
          overallStatus={data.overallStatus}
          reportType={data.reportType}
          urgentFlag={data.urgentFlag}
        />
      </motion.div>

      {/* 2. Summary Card + Read Aloud */}
      <motion.div
        variants={sectionItem}
        className="rounded-2xl border border-teal-100 bg-white p-5 shadow-card transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-teal-dark dark:text-teal-400">
            In Plain Words
          </h3>
          <ReadAloudButton text={data.patientSummary} language={language} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
          {data.patientSummary}
        </p>

        {data.attentionPoints?.length > 0 && (
          <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/30">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 dark:text-amber-300">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Key Takeaways
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-amber-950 dark:text-amber-100 sm:text-sm">
              {data.attentionPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>

      {/* 4. Count-up Stats Row + Recharts Donut */}
      <motion.div variants={sectionItem}>
        <StatsRow parameters={parameters} />
      </motion.div>

      {/* 3. Parameters Grid with Filter Tabs */}
      <motion.div variants={sectionItem} className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            Test Breakdown
          </h3>

          <div className="relative inline-grid grid-cols-3 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative z-10 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="param-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-brand-teal shadow-sm"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredParameters.map((param) => (
              <ParameterCard key={param.name} parameter={param} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredParameters.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            No parameters match this filter.
          </div>
        )}
      </motion.div>

      {/* Part 4 Extras: Doctor Questions + Lifestyle Tabs */}
      <motion.div variants={sectionItem} className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <DoctorQuestions
            questions={data.questionsForDoctor || []}
            reportType={data.reportType}
            overallStatus={data.overallStatus}
            patientSummary={data.patientSummary}
            disclaimer={data.disclaimer}
          />
        </div>
        <div className="lg:col-span-5">
          <LifestyleTabs lifestyleTips={data.lifestyleTips || []} />
        </div>
      </motion.div>
    </motion.div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import StatusBanner from './StatusBanner';
import StatsRow from './StatsRow';
import ParameterCard from './ParameterCard';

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

export default function ResultsDashboard({ data, isMock, onReset }) {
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-teal-900">
            <Sparkles className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
            Report Explained
          </span>
          {isMock && (
            <span className="rounded-full border border-teal-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
              Demo Mode
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs font-semibold text-brand-teal-dark shadow-sm transition-colors hover:bg-brand-mint-soft sm:text-sm"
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

      {/* 2. Summary Card */}
      <motion.div
        variants={sectionItem}
        className="rounded-2xl border border-teal-100 bg-white p-5 shadow-card sm:p-6"
      >
        <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-teal-dark">
          In Plain Words
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
          {data.patientSummary}
        </p>
      </motion.div>

      {/* 4. Count-up Stats Row + Recharts Donut */}
      <motion.div variants={sectionItem}>
        <StatsRow parameters={parameters} />
      </motion.div>

      {/* 3. Parameters Grid with Filter Tabs */}
      <motion.div variants={sectionItem} className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
            Test Breakdown
          </h3>

          <div className="relative inline-grid grid-cols-3 rounded-2xl bg-slate-200/70 p-1">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative z-10 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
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
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No parameters match this filter.
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

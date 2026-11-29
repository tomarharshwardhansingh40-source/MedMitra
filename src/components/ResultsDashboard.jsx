import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, RotateCcw, Sparkles } from 'lucide-react';
import EmptyIllustration from './ui/EmptyIllustration';
import StatusBanner from './StatusBanner';
import StatsRow from './StatsRow';
import ParameterCard from './ParameterCard';
import ReadAloudButton from './ReadAloudButton';
import DoctorQuestions from './DoctorQuestions';
import LifestyleTabs from './LifestyleTabs';
import BodySystemsMap from './BodySystemsMap';
import DietPlanner from './DietPlanner';
import FollowUpTimeline from './FollowUpTimeline';
import GlossaryText from './GlossaryText';
import CompareReports from './CompareReports';
import ShareActions from './ShareActions';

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

function inferSystem(param) {
  if (param.system) return param.system;
  const n = (param.name || '').toLowerCase();
  if (/cholesterol|ldl|hdl|triglyceride|cardiac|troponin|bnp/.test(n)) return 'Heart';
  if (/alt|ast|sgot|sgpt|bilirubin|albumin|liver|alp/.test(n)) return 'Liver';
  if (/creatinine|urea|bun|egfr|uric|kidney/.test(n)) return 'Kidney';
  if (/tsh|t3|t4|thyroid/.test(n)) return 'Thyroid';
  if (/glucose|sugar|hba1c|insulin|pancreas/.test(n)) return 'Pancreas';
  return 'Blood';
}

export default function ResultsDashboard({
  data,
  previousAnalysis,
  isMock,
  insightsLoading = false,
  language,
  onReset,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState('All');
  const [activeSystem, setActiveSystem] = useState(null);
  const [activeCharIndex, setActiveCharIndex] = useState(null);

  const parameters = data?.parameters || [];
  const disableTilt = parameters.length > 8;

  const computedHealthScore = useMemo(() => {
    if (typeof data?.healthScore === 'number') return data.healthScore;
    if (!parameters.length) return undefined;
    const normalCount = parameters.filter((p) => p.status === 'Normal').length;
    return Math.round((normalCount / parameters.length) * 100);
  }, [data?.healthScore, parameters]);

  const allNormal = useMemo(
    () => parameters.length > 0 && parameters.every((p) => p.status === 'Normal'),
    [parameters]
  );

  useEffect(() => {
    if (!allNormal || prefersReducedMotion) return;
    let active = true;
    import('canvas-confetti').then(({ default: confetti }) => {
      if (!active) return;
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#0d9488', '#14b8a6', '#ccfbf1', '#16a34a'],
      });
    });
    return () => {
      active = false;
    };
  }, [allNormal, data, prefersReducedMotion]);

  const filteredParameters = useMemo(() => {
    return parameters.filter((p) => {
      const matchesStatus =
        filter === 'Normal'
          ? p.status === 'Normal'
          : filter === 'Needs Attention'
            ? p.status !== 'Normal'
            : true;

      const matchesSystem = activeSystem
        ? inferSystem(p).toLowerCase() === activeSystem.toLowerCase()
        : true;

      return matchesStatus && matchesSystem;
    });
  }, [parameters, filter, activeSystem]);

  const highlightedSummary = useMemo(() => {
    const text = data?.patientSummary || '';
    if (activeCharIndex === null || !text) return null;
    const before = text.slice(0, activeCharIndex);
    const rest = text.slice(activeCharIndex);
    const wordMatch = rest.match(/^(\S+)([\s\S]*)$/);
    if (!wordMatch) return null;
    return { before, word: wordMatch[1], after: wordMatch[2] };
  }, [data?.patientSummary, activeCharIndex]);

  const handleFilterKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setFilter(FILTER_TABS[(idx + 1) % FILTER_TABS.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setFilter(FILTER_TABS[(idx - 1 + FILTER_TABS.length) % FILTER_TABS.length]);
    }
  };

  return (
    <motion.div
      variants={dashboardContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Top bar */}
      <motion.div
        variants={sectionItem}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2">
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

        <div className="no-print flex flex-wrap items-center gap-2">
          <ShareActions
            reportType={data.reportType}
            overallStatus={data.overallStatus}
            patientSummary={data.patientSummary}
            healthScore={computedHealthScore}
          />
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs font-semibold text-brand-teal-dark shadow-sm transition-colors hover:bg-brand-mint-soft dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700 sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Analyze Another
          </button>
        </div>
      </motion.div>

      {/* 1. StatusBanner (+ Emergency Card if urgent) */}
      <motion.div variants={sectionItem}>
        <StatusBanner
          overallStatus={data.overallStatus}
          reportType={data.reportType}
          urgentFlag={data.urgentFlag}
        />
      </motion.div>

      {/* 2. Summary Card + Glossary Tooltips + Read Aloud */}
      <motion.div
        variants={sectionItem}
        className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-teal-dark dark:text-teal-400">
            In Plain Words
          </h3>
          <ReadAloudButton
            text={data.patientSummary}
            language={language}
            onWordBoundary={setActiveCharIndex}
            onEnd={() => setActiveCharIndex(null)}
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
          {highlightedSummary ? (
            <>
              <span>{highlightedSummary.before}</span>
              <mark className="rounded bg-brand-mint px-1 text-teal-950 dark:bg-brand-neon-teal dark:text-slate-950">
                {highlightedSummary.word}
              </mark>
              <span>{highlightedSummary.after}</span>
            </>
          ) : (
            <GlossaryText text={data.patientSummary} glossary={data.glossary} />
          )}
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

      {/* 3. Stats Row + Lazy Donut */}
      <motion.div variants={sectionItem}>
        <StatsRow parameters={parameters} disableTilt={disableTilt} />
      </motion.div>

      {/* 4. Body Systems Map (skeleton while Stage 2 insights load) */}
      {insightsLoading && !data.bodySystems ? (
        <div className="glass-card space-y-3 rounded-2xl p-6">
          <div className="skeleton-shimmer h-5 w-44 rounded-full" />
          <div className="skeleton-shimmer h-40 w-full rounded-2xl" />
        </div>
      ) : (
        data.bodySystems?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BodySystemsMap
              bodySystems={data.bodySystems}
              activeSystem={activeSystem}
              onSelectSystem={setActiveSystem}
            />
          </motion.div>
        )
      )}

      {/* 5. Parameters Grid */}
      <motion.div variants={sectionItem} className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
              Test Breakdown
            </h3>
            {activeSystem && (
              <button
                type="button"
                onClick={() => setActiveSystem(null)}
                className="rounded-full bg-brand-mint px-2.5 py-0.5 text-xs font-semibold text-brand-teal-dark dark:bg-teal-900/60 dark:text-brand-neon-teal"
              >
                {activeSystem} ×
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter test parameters"
            className="no-print relative inline-grid w-full grid-cols-3 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-800 sm:w-auto"
          >
            {FILTER_TABS.map((tab, idx) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  type="button"
                  onClick={() => setFilter(tab)}
                  onKeyDown={(e) => handleFilterKeyDown(e, idx)}
                  className={`relative z-10 whitespace-nowrap rounded-xl px-2 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-sm ${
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
          <div className="glass-card rounded-2xl p-4">
            <EmptyIllustration
              variant="empty"
              title="No parameters match this filter"
              subtitle="Try switching back to All or clearing the selected organ filter."
            />
          </div>
        )}
      </motion.div>

      {/* 6. Stage 2 Diet Planner & Follow-Up Timeline (shimmer while loading) */}
      {insightsLoading && !data.dietPlan && !data.followUpTests ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="glass-card space-y-3 rounded-2xl p-6 lg:col-span-7">
            <div className="skeleton-shimmer h-5 w-40 rounded-full" />
            <div className="skeleton-shimmer h-28 w-full rounded-xl" />
          </div>
          <div className="glass-card space-y-3 rounded-2xl p-6 lg:col-span-5">
            <div className="skeleton-shimmer h-5 w-44 rounded-full" />
            <div className="skeleton-shimmer h-28 w-full rounded-xl" />
          </div>
        </div>
      ) : (
        (data.dietPlan || data.followUpTests?.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 lg:grid-cols-12"
          >
            {data.dietPlan && (
              <div className={data.followUpTests?.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <DietPlanner dietPlan={data.dietPlan} />
              </div>
            )}
            {data.followUpTests?.length > 0 && (
              <div className={data.dietPlan ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <FollowUpTimeline followUpTests={data.followUpTests} />
              </div>
            )}
          </motion.div>
        )
      )}

      {/* 7. Doctor Questions + Lifestyle Tabs */}
      <motion.div variants={sectionItem} className="grid gap-6 lg:grid-cols-12">
        <div className={data.lifestyleTips?.length > 0 || insightsLoading ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <DoctorQuestions
            questions={data.questionsForDoctor || []}
            reportType={data.reportType}
            overallStatus={data.overallStatus}
            patientSummary={data.patientSummary}
            healthScore={computedHealthScore}
            disclaimer={data.disclaimer}
          />
        </div>
        {(data.lifestyleTips?.length > 0 || insightsLoading) && (
          <div className="lg:col-span-5">
            {insightsLoading && !data.lifestyleTips ? (
              <div className="glass-card space-y-3 rounded-2xl p-6">
                <div className="skeleton-shimmer h-5 w-40 rounded-full" />
                <div className="skeleton-shimmer h-28 w-full rounded-xl" />
              </div>
            ) : (
              <LifestyleTabs lifestyleTips={data.lifestyleTips || []} />
            )}
          </div>
        )}
      </motion.div>

      {/* 8. Compare Reports */}
      <motion.div variants={sectionItem} className="no-print">
        <CompareReports
          currentAnalysis={data}
          previousAnalysis={previousAnalysis}
          language={language}
        />
      </motion.div>
    </motion.div>
  );
}

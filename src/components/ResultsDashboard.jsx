import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, HeartPulse, RotateCcw, Sparkles } from 'lucide-react';
import EmptyIllustration from './ui/EmptyIllustration';
import AnimatedNumber from './ui/AnimatedNumber';
import Badge from './ui/Badge';
import Button from './ui/Button';
import Card from './ui/Card';
import Chip from './ui/Chip';
import Skeleton from './ui/Skeleton';
import Tabs from './ui/Tabs';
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
        colors: ['#4f46e5', '#7c3aed', '#06b6d4', '#16a34a'],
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
          <Badge tone="brand">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Report Explained
          </Badge>
          {isMock && <Badge tone="neutral">Sample / Demo Mode</Badge>}
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <ShareActions
            reportType={data.reportType}
            overallStatus={data.overallStatus}
            patientSummary={data.patientSummary}
            healthScore={computedHealthScore}
          />
          <Button variant="secondary" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Analyze Another</span>
          </Button>
        </div>
      </motion.div>

      {/* 1. StatusBanner (+ Emergency Card if urgent) + Health Score */}
      <motion.div variants={sectionItem} className="grid gap-4 lg:grid-cols-12">
        <div className={typeof computedHealthScore === 'number' ? 'lg:col-span-9' : 'lg:col-span-12'}>
          <StatusBanner
            overallStatus={data.overallStatus}
            reportType={data.reportType}
            urgentFlag={data.urgentFlag}
          />
        </div>
        {typeof computedHealthScore === 'number' && (
          <Card className="flex flex-col items-center justify-center text-center lg:col-span-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
              Health Score
            </p>
            <p className="mt-1 text-3xl font-extrabold text-[var(--text)]">
              <AnimatedNumber value={computedHealthScore} suffix="/100" />
            </p>
            <p className="mt-1 text-[11px] text-[var(--muted)]">
              Wellness indicator · Not a diagnosis
            </p>
          </Card>
        )}
      </motion.div>

      {/* 2. Summary Card + Glossary Tooltips + Read Aloud */}
      <motion.div variants={sectionItem}>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-cyan-400">
              In Plain Words
            </h3>
            <ReadAloudButton
              text={data.patientSummary}
              language={language}
              onWordBoundary={setActiveCharIndex}
              onEnd={() => setActiveCharIndex(null)}
            />
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text)] sm:text-base">
            {highlightedSummary ? (
              <>
                <span>{highlightedSummary.before}</span>
                <mark className="brand-gradient rounded px-1 text-white">
                  {highlightedSummary.word}
                </mark>
                <span>{highlightedSummary.after}</span>
              </>
            ) : (
              <GlossaryText text={data.patientSummary} glossary={data.glossary} />
            )}
          </p>

          {data.attentionPoints?.length > 0 && (
            <div className="mt-4 rounded-2xl border border-amber-200/80 bg-status-attention-bg p-3.5 dark:border-amber-800/50">
              <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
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
        </Card>
      </motion.div>

      {/* 3. Stats Row + Lazy Donut */}
      <motion.div variants={sectionItem}>
        <StatsRow parameters={parameters} disableTilt={disableTilt} />
      </motion.div>

      {/* 4. Body Systems Map (skeleton while Stage 2 insights load) */}
      {insightsLoading && !data.bodySystems ? (
        <Card className="space-y-3">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-40 rounded-2xl" />
        </Card>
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
            <h3 className="text-lg font-extrabold text-[var(--text)] sm:text-xl">
              Test Breakdown
            </h3>
            {activeSystem && (
              <Chip active onClick={() => setActiveSystem(null)} className="px-2.5 py-0.5 text-xs">
                {activeSystem} ×
              </Chip>
            )}
          </div>

          <Tabs
            items={FILTER_TABS}
            value={filter}
            onChange={setFilter}
            variant="pill"
            layoutId="param-filter-pill"
            ariaLabel="Filter test parameters"
            className="no-print w-full sm:w-auto"
          />
        </div>

        <motion.div layout className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredParameters.map((param) => (
              <ParameterCard key={param.name} parameter={param} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredParameters.length === 0 && (
          <Card padding="p-4">
            <EmptyIllustration
              variant="empty"
              title="No parameters match this filter"
              subtitle="Try switching back to All or clearing the selected organ filter."
            />
          </Card>
        )}
      </motion.div>

      {/* 6. Stage 2 Diet Planner & Follow-Up Timeline */}
      {insightsLoading && !data.dietPlan && !data.followUpTests ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-3 lg:col-span-7">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-28 rounded-xl" />
          </Card>
          <Card className="space-y-3 lg:col-span-5">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-28 rounded-xl" />
          </Card>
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
              <Card className="space-y-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-28 rounded-xl" />
              </Card>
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

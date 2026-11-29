import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ChevronDown, RotateCcw, Search } from 'lucide-react';
import EmptyIllustration from './ui/EmptyIllustration';
import AnimatedNumber from './ui/AnimatedNumber';
import Button from './ui/Button';
import Chip from './ui/Chip';
import Skeleton from './ui/Skeleton';
import Tabs from './ui/Tabs';
import StatusBanner from './StatusBanner';
import StatsRow from './StatsRow';
import ParameterCard, { getParamAnchorId } from './ParameterCard';
import ReadAloudButton from './ReadAloudButton';
import DoctorQuestions from './DoctorQuestions';
import LifestyleTabs from './LifestyleTabs';
import BodySystemsMap from './BodySystemsMap';
import DietPlanner from './DietPlanner';
import FollowUpTimeline from './FollowUpTimeline';
import GlossaryText from './GlossaryText';
import CompareReports from './CompareReports';
import ShareActions from './ShareActions';
import { useReport } from '../context/ReportContext';

const FILTER_TABS = ['All', 'Needs attention', 'In range'];

const STATUS_PRIORITY = {
  Critical: 0,
  High: 1,
  Low: 2,
  Normal: 3,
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

function groupByCategory(list) {
  const groups = new Map();
  list.forEach((p) => {
    const cat = p.category || 'Other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(p);
  });
  return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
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
  const { askAboutParameter, focusedParam } = useReport();

  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInRange, setShowInRange] = useState(false);
  const [activeSystem, setActiveSystem] = useState(null);
  const [activeCharIndex, setActiveCharIndex] = useState(null);

  const parameters = data?.parameters || [];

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

  const filteredBase = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return parameters.filter((p) => {
      const matchesQuery = !q || (p.name || '').toLowerCase().includes(q);
      const matchesSystem = activeSystem
        ? inferSystem(p).toLowerCase() === activeSystem.toLowerCase()
        : true;
      return matchesQuery && matchesSystem;
    });
  }, [parameters, searchQuery, activeSystem]);

  const needsAttentionRows = useMemo(() => {
    const rows = filteredBase
      .filter((p) => p.status !== 'Normal')
      .sort(
        (a, b) =>
          (STATUS_PRIORITY[a.status] ?? 2) - (STATUS_PRIORITY[b.status] ?? 2)
      );
    return groupByCategory(rows);
  }, [filteredBase]);

  const inRangeRows = useMemo(() => {
    const rows = filteredBase.filter((p) => p.status === 'Normal');
    return groupByCategory(rows);
  }, [filteredBase]);

  const needsAttentionCount = needsAttentionRows.reduce((sum, [, arr]) => sum + arr.length, 0);
  const inRangeCount = inRangeRows.reduce((sum, [, arr]) => sum + arr.length, 0);

  const showNeedsSection = filter !== 'In range' && needsAttentionCount > 0;
  const showInRangeSection = filter !== 'Needs attention' && inRangeCount > 0;
  const inRangeExpanded = filter === 'In range' || showInRange || Boolean(searchQuery.trim());

  useEffect(() => {
    if (!focusedParam?.name) return;
    const match = parameters.find(
      (p) => (p.name || '').toLowerCase() === focusedParam.name.toLowerCase()
    );
    if (!match) return;

    if (match.status === 'Normal') {
      setShowInRange(true);
    }
    if (filter !== 'All') setFilter('All');
    if (searchQuery) setSearchQuery('');
    if (activeSystem) setActiveSystem(null);

    const timer = setTimeout(() => {
      const el = document.getElementById(getParamAnchorId(match.name));
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }, 90);

    return () => clearTimeout(timer);
  }, [focusedParam, parameters, filter, searchQuery, activeSystem, prefersReducedMotion]);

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
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-[880px] space-y-8"
    >
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--muted)]">
          <span>{data.reportType || 'Medical Report'}</span>
          {isMock && (
            <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px]">
              Sample Demo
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
          <Button variant="secondary" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Analyze Another</span>
          </Button>
        </div>
      </div>

      {/* Emergency / Status Banner */}
      <StatusBanner
        overallStatus={data.overallStatus}
        reportType={data.reportType}
        urgentFlag={data.urgentFlag}
      />

      {/* Flat Top Summary & Health Score (no card border, large number, short sentence) */}
      <section className="grid items-start gap-6 border-b border-[var(--border)] pb-8 sm:grid-cols-12">
        {typeof computedHealthScore === 'number' && (
          <div className="sm:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Health Score
            </p>
            <p className="mt-1 text-5xl font-extrabold tracking-tight text-[var(--text)]">
              <AnimatedNumber value={computedHealthScore} />
              <span className="text-lg font-medium text-[var(--muted)]"> / 100</span>
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Wellness indicator · Not a diagnosis
            </p>
          </div>
        )}

        <div className={typeof computedHealthScore === 'number' ? 'sm:col-span-8' : 'sm:col-span-12'}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
              Summary
            </h2>
            <ReadAloudButton
              text={data.patientSummary}
              language={language}
              onWordBoundary={setActiveCharIndex}
              onEnd={() => setActiveCharIndex(null)}
            />
          </div>

          <p className="mt-2 text-base leading-relaxed text-[var(--text)]">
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
            <ul className="mt-4 space-y-1.5 text-xs text-[var(--muted)] sm:text-sm">
              {data.attentionPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-attention" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Minimal Stats Strip */}
      <StatsRow parameters={parameters} />

      {/* Minimal Parameter List Section */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-[var(--text)]">Test Results</h2>
            {activeSystem && (
              <Chip active onClick={() => setActiveSystem(null)} className="px-2.5 py-1 text-xs">
                {activeSystem} ×
              </Chip>
            )}
          </div>

          <div className="no-print flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search test..."
                aria-label="Search test names"
                className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus:border-indigo-500 focus:outline-none sm:w-44"
              />
            </div>

            <Tabs
              items={FILTER_TABS}
              value={filter}
              onChange={setFilter}
              variant="underline"
              layoutId="param-filter-underline"
              ariaLabel="Filter test parameters"
            />
          </div>
        </div>

        {/* Group 1: Needs attention (N) */}
        {showNeedsSection && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[var(--text)]">
              Needs attention ({needsAttentionCount})
            </h3>
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {needsAttentionRows.map(([cat, rows]) => (
                <div key={cat} className="divide-y divide-[var(--border)]">
                  <div className="bg-slate-50/60 px-1 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] dark:bg-white/[0.02] sm:px-2">
                    {cat}
                  </div>
                  {rows.map((param) => (
                    <ParameterCard
                      key={param.name}
                      parameter={param}
                      onAskAi={askAboutParameter}
                      isHighlighted={focusedParam?.name === param.name}
                      expandSignal={focusedParam?.name === param.name ? focusedParam.ts : 0}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Group 2: In range (N) — collapsed by default with Show all toggle */}
        {showInRangeSection && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[var(--text)]">
                In range ({inRangeCount})
              </h3>
              {filter !== 'In range' && (
                <button
                  type="button"
                  onClick={() => setShowInRange((prev) => !prev)}
                  aria-expanded={inRangeExpanded}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-800 dark:text-cyan-300"
                >
                  <span>{inRangeExpanded ? 'Hide' : 'Show all'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      inRangeExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {inRangeExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
                >
                  {inRangeRows.map(([cat, rows]) => (
                    <div key={cat} className="divide-y divide-[var(--border)]">
                      <div className="bg-slate-50/60 px-1 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] dark:bg-white/[0.02] sm:px-2">
                        {cat}
                      </div>
                      {rows.map((param) => (
                        <ParameterCard
                          key={param.name}
                          parameter={param}
                          onAskAi={askAboutParameter}
                          isHighlighted={focusedParam?.name === param.name}
                          expandSignal={focusedParam?.name === param.name ? focusedParam.ts : 0}
                        />
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {!showNeedsSection && !showInRangeSection && (
          <div className="border-y border-[var(--border)] py-4">
            <EmptyIllustration
              variant="empty"
              title="No matching tests"
              subtitle="Try clearing your search or switching back to All."
            />
          </div>
        )}
      </section>

      {/* Body Systems Map */}
      {insightsLoading && !data.bodySystems ? (
        <div className="space-y-3 border-t border-[var(--border)] pt-6">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>
      ) : (
        data.bodySystems?.length > 0 && (
          <BodySystemsMap
            bodySystems={data.bodySystems}
            activeSystem={activeSystem}
            onSelectSystem={setActiveSystem}
          />
        )
      )}

      {/* Diet Planner & Follow-Up Timeline */}
      {insightsLoading && !data.dietPlan && !data.followUpTests ? (
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
        </div>
      ) : (
        (data.dietPlan || data.followUpTests?.length > 0) && (
          <div className="grid gap-6 md:grid-cols-2">
            {data.dietPlan && <DietPlanner dietPlan={data.dietPlan} />}
            {data.followUpTests?.length > 0 && (
              <FollowUpTimeline followUpTests={data.followUpTests} />
            )}
          </div>
        )
      )}

      {/* Doctor Questions + Lifestyle Tips */}
      <div className="grid gap-6 md:grid-cols-2">
        <DoctorQuestions
          questions={data.questionsForDoctor || []}
          reportType={data.reportType}
          overallStatus={data.overallStatus}
          patientSummary={data.patientSummary}
          healthScore={computedHealthScore}
          disclaimer={data.disclaimer}
        />
        {(data.lifestyleTips?.length > 0 || insightsLoading) &&
          (insightsLoading && !data.lifestyleTips ? (
            <Skeleton className="h-36 rounded-2xl" />
          ) : (
            <LifestyleTabs lifestyleTips={data.lifestyleTips || []} />
          ))}
      </div>

      {/* Compare Reports */}
      <div className="no-print">
        <CompareReports
          currentAnalysis={data}
          previousAnalysis={previousAnalysis}
          language={language}
        />
      </div>
    </motion.div>
  );
}

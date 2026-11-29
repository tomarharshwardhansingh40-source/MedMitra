import { lazy, memo, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import AnimatedNumber from './ui/AnimatedNumber';
import TiltCard from './ui/TiltCard';
import Skeleton from './ui/Skeleton';

const StatsDonut = lazy(() => import('./StatsDonut'));

const STAT_CONFIG = [
  {
    key: 'Normal',
    label: 'Normal',
    color: '#16a34a',
    cardClass:
      'bg-status-normal-bg border-green-200/80 text-status-normal shadow-glow-normal dark:border-green-800/60 dark:text-green-400',
  },
  {
    key: 'Low',
    label: 'Low',
    color: '#f59e0b',
    cardClass:
      'bg-status-attention-bg border-amber-200/80 text-status-attention shadow-glow-attention dark:border-amber-800/60 dark:text-amber-300',
  },
  {
    key: 'High',
    label: 'High',
    color: '#d97706',
    cardClass:
      'bg-status-attention-bg border-amber-200/80 text-status-attention shadow-glow-attention dark:border-amber-800/60 dark:text-amber-300',
  },
  {
    key: 'Critical',
    label: 'Critical',
    color: '#ef4444',
    cardClass:
      'bg-status-critical-bg border-red-200/80 text-status-critical shadow-glow-critical dark:border-red-800/60 dark:text-red-400',
  },
];

const StatsRow = memo(function StatsRow({ parameters = [], disableTilt = false }) {
  const prefersReducedMotion = useReducedMotion();

  const counts = STAT_CONFIG.map((cfg) => ({
    ...cfg,
    value: parameters.filter((p) => p.status === cfg.key).length,
  }));

  const chartData = counts.filter((item) => item.value > 0);
  const donutData =
    chartData.length > 0
      ? chartData
      : [{ key: 'Empty', label: 'No data', value: 1, color: '#e2e8f0' }];

  return (
    <TiltCard maxTilt={2} disabled={disableTilt} className="p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
        <div className="grid grid-cols-2 gap-3 sm:col-span-8 sm:grid-cols-4">
          {counts.map((stat) => (
            <motion.div
              key={stat.key}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className={`rounded-2xl border p-3.5 text-center transition-colors duration-300 ${stat.cardClass}`}
            >
              <p className="text-2xl font-extrabold leading-none sm:text-3xl">
                <AnimatedNumber value={stat.value} />
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[var(--text)]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 border-t border-[var(--border)] pt-4 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <div className="h-28 w-28 shrink-0">
            <Suspense fallback={<Skeleton className="h-28 w-28 rounded-full" />}>
              <StatsDonut donutData={donutData} showPadding={chartData.length > 1} />
            </Suspense>
          </div>

          <div className="space-y-1 text-left">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              Breakdown
            </p>
            <p className="text-lg font-extrabold text-[var(--text)]">
              <AnimatedNumber value={parameters.length} suffix=" Tests" />
            </p>
            <p className="text-xs text-[var(--muted)]">
              Tap any card below to learn more
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
});

export default StatsRow;

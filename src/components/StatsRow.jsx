import { lazy, memo, Suspense } from 'react';
import AnimatedNumber from './ui/AnimatedNumber';
import Skeleton from './ui/Skeleton';

const StatsDonut = lazy(() => import('./StatsDonut'));

const STAT_CONFIG = [
  { key: 'Normal', label: 'Normal', color: '#16a34a', textClass: 'text-status-normal' },
  { key: 'Low', label: 'Low', color: '#f59e0b', textClass: 'text-status-attention' },
  { key: 'High', label: 'High', color: '#d97706', textClass: 'text-status-attention' },
  { key: 'Critical', label: 'Critical', color: '#ef4444', textClass: 'text-status-critical' },
];

const StatsRow = memo(function StatsRow({ parameters = [] }) {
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
    <div className="grid items-center gap-6 border-y border-[var(--border)] py-5 sm:grid-cols-12">
      <div className="grid grid-cols-4 gap-3 sm:col-span-8">
        {counts.map((stat) => (
          <div key={stat.key} className="text-center sm:text-left">
            <p className={`text-2xl font-extrabold leading-none sm:text-3xl ${stat.textClass}`}>
              <AnimatedNumber value={stat.value} />
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 sm:col-span-4 sm:justify-end">
        <div className="h-24 w-24 shrink-0">
          <Suspense fallback={<Skeleton className="h-24 w-24 rounded-full" />}>
            <StatsDonut donutData={donutData} showPadding={chartData.length > 1} />
          </Suspense>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Overview
          </p>
          <p className="text-base font-bold text-[var(--text)]">
            <AnimatedNumber value={parameters.length} suffix=" Tests" />
          </p>
        </div>
      </div>
    </div>
  );
});

export default StatsRow;

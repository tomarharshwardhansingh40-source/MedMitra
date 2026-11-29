import { motion, useReducedMotion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import AnimatedNumber from './ui/AnimatedNumber';
import TiltCard from './ui/TiltCard';

const STAT_CONFIG = [
  {
    key: 'Normal',
    label: 'Normal',
    color: '#16a34a',
    cardClass:
      'bg-green-50/80 border-green-200/80 text-status-normal shadow-glow-normal dark:bg-green-950/35 dark:border-green-800/60 dark:text-green-400',
  },
  {
    key: 'Low',
    label: 'Low',
    color: '#d97706',
    cardClass:
      'bg-amber-50/80 border-amber-200/80 text-status-attention shadow-glow-attention dark:bg-amber-950/35 dark:border-amber-800/60 dark:text-amber-300',
  },
  {
    key: 'High',
    label: 'High',
    color: '#f59e0b',
    cardClass:
      'bg-amber-50/80 border-amber-200/80 text-status-attention shadow-glow-attention dark:bg-amber-950/35 dark:border-amber-800/60 dark:text-amber-300',
  },
  {
    key: 'Critical',
    label: 'Critical',
    color: '#dc2626',
    cardClass:
      'bg-red-50/80 border-red-200/80 text-status-critical shadow-glow-critical dark:bg-red-950/35 dark:border-red-800/60 dark:text-red-400',
  },
];

export default function StatsRow({ parameters = [] }) {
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
    <TiltCard maxTilt={2} className="p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
        <div className="grid grid-cols-2 gap-3 sm:col-span-8 sm:grid-cols-4">
          {counts.map((stat) => (
            <motion.div
              key={stat.key}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className={`rounded-2xl border p-3.5 text-center transition-colors duration-300 ${stat.cardClass}`}
            >
              <p className="text-2xl font-bold leading-none sm:text-3xl">
                <AnimatedNumber value={stat.value} />
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 border-t border-slate-200/60 pt-4 dark:border-white/10 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <div className="h-28 w-28 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={48}
                  paddingAngle={chartData.length > 1 ? 3 : 0}
                  isAnimationActive={!prefersReducedMotion}
                  animationDuration={750}
                >
                  {donutData.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #ccfbf1',
                    fontSize: '12px',
                    fontFamily: 'Poppins, sans-serif',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 text-left">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Breakdown
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              <AnimatedNumber value={parameters.length} suffix=" Tests" />
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap any card below to learn more
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

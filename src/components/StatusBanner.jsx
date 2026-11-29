import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertOctagon, AlertTriangle, CheckCircle2, PhoneCall, Siren } from 'lucide-react';

const STATUS_THEMES = {
  'Mostly Normal': {
    container:
      'border-green-200 bg-green-50/85 text-green-950 shadow-glow-normal dark:border-green-800/70 dark:bg-green-950/35 dark:text-green-100',
    iconWrap:
      'bg-green-100 text-status-normal dark:bg-green-900/60 dark:text-green-400',
    badge:
      'bg-status-normal-bg text-status-normal dark:bg-green-900/70 dark:text-green-300',
    Icon: CheckCircle2,
    subtitle: 'Most markers look healthy and within normal reference ranges.',
  },
  'Needs Attention': {
    container:
      'border-amber-200 bg-amber-50/85 text-amber-950 shadow-glow-attention dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100',
    iconWrap:
      'bg-amber-100 text-status-attention dark:bg-amber-900/60 dark:text-amber-300',
    badge:
      'bg-status-attention-bg text-status-attention dark:bg-amber-900/70 dark:text-amber-200',
    Icon: AlertTriangle,
    subtitle: 'A few values are outside the ideal range and worth discussing with your doctor.',
  },
  'Consult Doctor Soon': {
    container:
      'border-red-200 bg-red-50/85 text-red-950 shadow-glow-critical dark:border-red-800/70 dark:bg-red-950/35 dark:text-red-100',
    iconWrap:
      'bg-red-100 text-status-critical dark:bg-red-900/60 dark:text-red-300',
    badge:
      'bg-status-critical-bg text-status-critical dark:bg-red-900/70 dark:text-red-200',
    Icon: AlertOctagon,
    subtitle: 'Some findings need timely medical review with a qualified physician.',
  },
};

const StatusBanner = memo(function StatusBanner({ overallStatus, reportType, urgentFlag }) {
  const prefersReducedMotion = useReducedMotion();
  const theme = STATUS_THEMES[overallStatus] || STATUS_THEMES['Needs Attention'];
  const StatusIcon = theme.Icon;

  return (
    <div className="space-y-4">
      {urgentFlag?.isUrgent && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-300 bg-red-50 p-4 shadow-glow-critical transition-colors duration-300 dark:border-red-700 dark:bg-red-950/60 sm:p-5"
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.25, 0.6, 0.25], scale: [0.99, 1.01, 0.99] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-2xl bg-red-400/15"
            />
          )}
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-status-critical text-white shadow-sm"
              >
                <Siren className="h-5 w-5" aria-hidden="true" />
              </motion.div>
              <div>
                <p className="text-sm font-bold text-red-900 dark:text-red-200 sm:text-base">
                  Urgent Medical Attention Suggested
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-800 dark:text-red-200 sm:text-sm">
                  {urgentFlag.reason ||
                    'One or more readings appear critically outside typical ranges. Seek prompt medical care.'}
                </p>
              </div>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <a
                href="tel:108"
                className="inline-flex items-center gap-1.5 rounded-xl bg-status-critical px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call 108 (ambulance)</span>
              </a>
              <a
                href="tel:112"
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-status-critical transition-colors hover:bg-red-100 dark:border-red-700 dark:bg-red-950 dark:text-red-200"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call 112</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div
        className={`rounded-2xl border p-5 shadow-card transition-colors duration-300 sm:p-6 ${theme.container}`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5 sm:items-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.08 }}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${theme.iconWrap}`}
            >
              <StatusIcon className="h-6 w-6" aria-hidden="true" />
            </motion.div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
                  {overallStatus}
                </span>
                {reportType && (
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {reportType}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm font-semibold sm:text-base">{theme.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default StatusBanner;

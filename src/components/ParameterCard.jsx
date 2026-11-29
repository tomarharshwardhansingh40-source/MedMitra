import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import RangeBar from './RangeBar';

const BADGE_CLASSES = {
  Normal:
    'bg-status-normal-bg text-status-normal dark:bg-green-900/50 dark:text-green-300',
  Low: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/50 dark:text-amber-300',
  High: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/50 dark:text-amber-300',
  Critical:
    'bg-status-critical-bg text-status-critical dark:bg-red-900/50 dark:text-red-300',
};

const ParameterCard = memo(function ParameterCard({ parameter }) {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const badgeClass = BADGE_CLASSES[parameter.status] || BADGE_CLASSES.Normal;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="glass-card cv-auto rounded-2xl p-4 shadow-card transition-colors duration-300 sm:p-5"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full text-left focus:outline-none"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
              {parameter.name}
            </h3>
            <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {parameter.value}{' '}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                {parameter.unit}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badgeClass}`}>
              {parameter.status}
            </span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </div>
        </div>

        <RangeBar
          value={parameter.value}
          referenceRange={parameter.referenceRange}
          status={parameter.status}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="details"
            layout
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-2.5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300 sm:text-sm"
          >
            <div>
              <span className="font-semibold text-slate-800 dark:text-white">
                What this measures:{' '}
              </span>
              <span>{parameter.meaning}</span>
            </div>
            {parameter.whatItMeansForYou && (
              <div className="rounded-xl bg-brand-mint-soft/75 p-3 text-teal-950 dark:bg-teal-950/40 dark:text-teal-100">
                <span className="font-semibold text-brand-teal-dark dark:text-teal-300">
                  What it means for you:{' '}
                </span>
                <span>{parameter.whatItMeansForYou}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

export default ParameterCard;

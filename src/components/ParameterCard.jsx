import { memo } from 'react';
import { motion } from 'framer-motion';
import Accordion from './ui/Accordion';
import Badge from './ui/Badge';
import RangeBar from './RangeBar';

const STATUS_TONE = {
  Normal: 'normal',
  Low: 'warning',
  High: 'warning',
  Critical: 'critical',
};

const ParameterCard = memo(function ParameterCard({ parameter, enableLayout = true }) {
  const tone = STATUS_TONE[parameter.status] || 'normal';

  return (
    <motion.div
      layout={enableLayout}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="cv-auto"
    >
      <Accordion
        header={
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                  {parameter.name}
                </h3>
                <p className="mt-1 text-xl font-extrabold text-[var(--text)] sm:text-2xl">
                  {parameter.value}{' '}
                  <span className="text-xs font-medium text-[var(--muted)] sm:text-sm">
                    {parameter.unit}
                  </span>
                </p>
              </div>
              <Badge tone={tone}>{parameter.status}</Badge>
            </div>
            <RangeBar
              value={parameter.value}
              referenceRange={parameter.referenceRange}
              status={parameter.status}
            />
          </div>
        }
      >
        <div className="space-y-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
          <div>
            <span className="font-semibold text-[var(--text)]">
              What this measures:{' '}
            </span>
            <span>{parameter.meaning}</span>
          </div>
          {parameter.whatItMeansForYou && (
            <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/70 p-3 text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-[#e6e8ff]">
              <span className="font-semibold text-indigo-700 dark:text-cyan-300">
                What it means for you:{' '}
              </span>
              <span>{parameter.whatItMeansForYou}</span>
            </div>
          )}
        </div>
      </Accordion>
    </motion.div>
  );
});

export default ParameterCard;

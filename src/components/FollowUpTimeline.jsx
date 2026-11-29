import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

const FollowUpTimeline = memo(function FollowUpTimeline({ followUpTests = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!Array.isArray(followUpTests) || followUpTests.length === 0) {
    return null;
  }

  return (
    <Card>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
          <CalendarClock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
            Suggested Follow-Up Tests
          </h3>
          <p className="text-xs text-[var(--muted)]">
            Discuss these timelines with your doctor
          </p>
        </div>
      </div>

      <div className="relative mt-5 pl-6">
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="brand-gradient absolute bottom-3 left-2.5 top-3 w-0.5 origin-top rounded-full"
        />

        <div className="space-y-3.5">
          {followUpTests.map((item, idx) => (
            <motion.div
              key={`${item.test}-${idx}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.09, type: 'spring', stiffness: 260, damping: 24 }}
              className="relative rounded-2xl border border-[var(--border)] bg-indigo-50/35 p-3.5 dark:bg-white/5"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.09 + 0.1, type: 'spring', stiffness: 360, damping: 18 }}
                className="absolute -left-[20px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white bg-indigo-600 shadow-sm dark:border-[#0a0a1f] dark:bg-cyan-400"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[var(--text)]">{item.test}</p>
                {item.whenToRepeat && (
                  <Badge tone="brand">{item.whenToRepeat}</Badge>
                )}
              </div>
              {item.why && (
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {item.why}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
});

export default FollowUpTimeline;

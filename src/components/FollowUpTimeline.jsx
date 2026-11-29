import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock } from 'lucide-react';

const FollowUpTimeline = memo(function FollowUpTimeline({ followUpTests = [] }) {
  const prefersReducedMotion = useReducedMotion();

  if (!Array.isArray(followUpTests) || followUpTests.length === 0) {
    return null;
  }

  return (
    <div className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
          <CalendarClock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            Suggested Follow-Up Tests
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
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
          className="absolute bottom-3 left-2.5 top-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-brand-teal to-brand-violet"
        />

        <div className="space-y-3.5">
          {followUpTests.map((item, idx) => (
            <motion.div
              key={`${item.test}-${idx}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.09, type: 'spring', stiffness: 260, damping: 24 }}
              className="relative rounded-xl border border-teal-100/80 bg-white/80 p-3.5 dark:border-white/10 dark:bg-white/5"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.09 + 0.1, type: 'spring', stiffness: 360, damping: 18 }}
                className="absolute -left-[20px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-teal shadow-sm dark:border-slate-900 dark:bg-brand-neon-teal"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.test}
                </p>
                {item.whenToRepeat && (
                  <span className="rounded-full bg-brand-mint px-2.5 py-0.5 text-[11px] font-semibold text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
                    {item.whenToRepeat}
                  </span>
                )}
              </div>
              {item.why && (
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {item.why}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default FollowUpTimeline;

import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock, ShieldAlert, UtensilsCrossed } from 'lucide-react';
import Card from './ui/Card';
import Tabs from './ui/Tabs';

const DIET_TABS = ['Eat more', 'Limit', 'Sample day'];

const chipListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const chipItemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const DietPlanner = memo(function DietPlanner({ dietPlan }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('Eat more');

  if (!dietPlan) {
    return null;
  }

  const eatItems = Array.isArray(dietPlan.eat) ? dietPlan.eat : [];
  const limitItems = Array.isArray(dietPlan.limit) ? dietPlan.limit : [];
  const sampleDay = dietPlan.sampleDay || {};

  if (!eatItems.length && !limitItems.length && !Object.keys(sampleDay).length) {
    return null;
  }

  const mealSlots = [
    { label: 'Morning · Breakfast', value: sampleDay.breakfast },
    { label: 'Afternoon · Lunch', value: sampleDay.lunch },
    { label: 'Evening · Snacks', value: sampleDay.snacks },
    { label: 'Night · Dinner', value: sampleDay.dinner },
  ].filter((m) => Boolean(m.value));

  return (
    <Card>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
            Smart Diet Planner
          </h3>
          <p className="text-xs text-[var(--muted)]">
            Practical, Indian-friendly food choices for your report
          </p>
        </div>
      </div>

      <Tabs
        items={DIET_TABS}
        value={activeTab}
        onChange={setActiveTab}
        layoutId="diet-tab-underline"
        ariaLabel="Diet planner views"
        className="mt-4"
      />

      <div className="mt-4">
        <AnimatePresence mode="wait">
          {activeTab === 'Eat more' && (
            <motion.div
              key="eat-more"
              role="tabpanel"
              variants={chipListVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="flex flex-wrap gap-2"
            >
              {eatItems.map((food) => (
                <motion.span
                  key={food}
                  variants={chipItemVariants}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-status-normal-bg px-3 py-2 text-xs font-medium text-green-900 dark:border-green-800/60 dark:text-green-200 sm:text-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-status-normal" aria-hidden="true" />
                  <span>{food}</span>
                </motion.span>
              ))}
            </motion.div>
          )}

          {activeTab === 'Limit' && (
            <motion.div
              key="limit"
              role="tabpanel"
              variants={chipListVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="flex flex-wrap gap-2"
            >
              {limitItems.map((food) => (
                <motion.span
                  key={food}
                  variants={chipItemVariants}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-status-attention-bg px-3 py-2 text-xs font-medium text-amber-950 dark:border-amber-800/60 dark:text-amber-200 sm:text-sm"
                >
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-status-attention" aria-hidden="true" />
                  <span>{food}</span>
                </motion.span>
              ))}
            </motion.div>
          )}

          {activeTab === 'Sample day' && (
            <motion.div
              key="sample-day"
              role="tabpanel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative pl-6"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="brand-gradient absolute bottom-3 left-2.5 top-3 w-0.5 origin-top rounded-full"
              />

              <div className="space-y-3">
                {mealSlots.map((slot, idx) => (
                  <motion.div
                    key={slot.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.08, type: 'spring', stiffness: 260, damping: 24 }}
                    className="relative rounded-2xl border border-[var(--border)] bg-indigo-50/35 p-3 dark:bg-white/5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[19px] top-4 h-3 w-3 rounded-full border-2 border-white bg-indigo-600 dark:border-[#0b0d12] dark:bg-cyan-400"
                    />
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-cyan-300">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {slot.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                      {slot.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
});

export default DietPlanner;

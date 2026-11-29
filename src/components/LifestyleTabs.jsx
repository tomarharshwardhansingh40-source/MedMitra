import { memo, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Dumbbell, HeartHandshake, Moon, Utensils } from 'lucide-react';
import Card from './ui/Card';
import Tabs from './ui/Tabs';

const TABS = [
  { key: 'Diet', label: 'Diet', Icon: Utensils },
  { key: 'Exercise', label: 'Exercise', Icon: Dumbbell },
  { key: 'Sleep', label: 'Sleep', Icon: Moon },
  { key: 'Habits', label: 'Habits', Icon: HeartHandshake },
];

const FALLBACK_TIPS = {
  Diet: 'Focus on whole grains, fresh vegetables, pulses, and balanced meals while limiting excess sugar and fried foods.',
  Exercise: 'Aim for at least 30 minutes of moderate movement such as brisk walking, cycling, or stretching most days.',
  Sleep: 'Maintain a consistent 7–8 hour sleep routine and limit screens 30 minutes before bedtime.',
  Habits: 'Stay well hydrated, manage daily stress with short breathing breaks, and follow up regularly with your doctor.',
};

function matchCategory(category = '') {
  const lower = category.toLowerCase();
  if (lower.includes('diet') || lower.includes('food') || lower.includes('iron') || lower.includes('carb') || lower.includes('fat') || lower.includes('nutrition')) {
    return 'Diet';
  }
  if (lower.includes('exercise') || lower.includes('move') || lower.includes('walk') || lower.includes('fitness')) {
    return 'Exercise';
  }
  if (lower.includes('sleep') || lower.includes('rest')) {
    return 'Sleep';
  }
  if (lower.includes('habit') || lower.includes('lifestyle')) {
    return 'Habits';
  }
  return null;
}

const LifestyleTabs = memo(function LifestyleTabs({ lifestyleTips = [] }) {
  const [activeTab, setActiveTab] = useState('Diet');

  const tipsByTab = useMemo(() => {
    const grouped = { Diet: [], Exercise: [], Sleep: [], Habits: [] };

    lifestyleTips.forEach((item) => {
      const direct = TABS.find((t) => t.key.toLowerCase() === item.category?.toLowerCase())?.key;
      const mapped = direct || matchCategory(item.category) || 'Habits';
      grouped[mapped].push(item);
    });

    return grouped;
  }, [lifestyleTips]);

  const activeTips = tipsByTab[activeTab];
  const ActiveIcon = TABS.find((t) => t.key === activeTab)?.Icon || Utensils;

  return (
    <Card>
      <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
        Everyday Wellness Tips
      </h3>
      <p className="mt-0.5 text-xs text-[var(--muted)]">
        Gentle lifestyle habits tailored to your report
      </p>

      <Tabs
        items={TABS}
        value={activeTab}
        onChange={setActiveTab}
        layoutId="lifestyle-tab-underline"
        ariaLabel="Lifestyle tips"
        className="mt-4"
      />

      <div className="mt-4 min-h-[96px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-2.5"
          >
            {activeTips.length > 0 ? (
              activeTips.map((item, idx) => (
                <div
                  key={`${activeTab}-${idx}`}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-3.5 text-xs leading-relaxed text-[var(--text)] transition-colors duration-300 dark:bg-white/5 sm:text-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm dark:bg-indigo-500/20 dark:text-cyan-300">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-indigo-700 dark:text-cyan-300">
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-[var(--muted)]">{item.tip}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-3.5 text-xs leading-relaxed text-[var(--text)] transition-colors duration-300 dark:bg-white/5 sm:text-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm dark:bg-indigo-500/20 dark:text-cyan-300">
                  <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-[var(--muted)]">{FALLBACK_TIPS[activeTab]}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Card>
  );
});

export default LifestyleTabs;

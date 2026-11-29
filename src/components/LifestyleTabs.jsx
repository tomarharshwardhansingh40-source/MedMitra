import { memo, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Dumbbell, HeartHandshake, Moon, Utensils } from 'lucide-react';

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
    <div className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6">
      <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
        Everyday Wellness Tips
      </h3>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
        Gentle lifestyle habits tailored to your report
      </p>

      {/* Tabs with sliding underline (layoutId) */}
      <div
        role="tablist"
        aria-label="Lifestyle tips"
        className="mt-4 flex gap-1 border-b border-slate-200 dark:border-slate-700"
      >
        {TABS.map(({ key, label, Icon }, idx) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              type="button"
              onClick={() => setActiveTab(key)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setActiveTab(TABS[(idx + 1) % TABS.length].key);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].key);
                }
              }}
              className={`relative flex flex-1 items-center justify-center gap-1.5 px-2 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? 'text-brand-teal dark:text-teal-300'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{label}</span>
              {isActive && (
                <motion.span
                  layoutId="lifestyle-tab-underline"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-brand-teal dark:bg-teal-400"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Cross-fade panel */}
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
                  className="flex items-start gap-3 rounded-xl bg-brand-mint-soft/75 p-3.5 text-xs leading-relaxed text-teal-950 transition-colors duration-300 dark:bg-teal-950/40 dark:text-slate-200 sm:text-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-brand-teal shadow-sm dark:bg-slate-800 dark:text-teal-300">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-teal-dark dark:text-teal-300">
                      {item.category}
                    </p>
                    <p className="mt-0.5">{item.tip}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-start gap-3 rounded-xl bg-brand-mint-soft/75 p-3.5 text-xs leading-relaxed text-teal-950 transition-colors duration-300 dark:bg-teal-950/40 dark:text-slate-200 sm:text-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-brand-teal shadow-sm dark:bg-slate-800 dark:text-teal-300">
                  <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p>{FALLBACK_TIPS[activeTab]}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
});

export default LifestyleTabs;

import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const HOTSPOTS = [
  { system: 'Thyroid', x: 110, y: 66, label: 'Thyroid' },
  { system: 'Heart', x: 118, y: 108, label: 'Heart' },
  { system: 'Liver', x: 92, y: 138, label: 'Liver' },
  { system: 'Pancreas', x: 118, y: 150, label: 'Pancreas' },
  { system: 'Kidney', x: 134, y: 162, label: 'Kidney' },
  { system: 'Blood', x: 74, y: 116, label: 'Blood' },
];

const STATUS_DOT = {
  Normal: {
    fill: '#16a34a',
    ring: 'rgba(22, 163, 74, 0.35)',
    badge: 'bg-status-normal-bg text-status-normal dark:bg-green-900/60 dark:text-green-300',
  },
  'Needs Attention': {
    fill: '#d97706',
    ring: 'rgba(217, 119, 6, 0.4)',
    badge: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/60 dark:text-amber-300',
  },
  Watch: {
    fill: '#d97706',
    ring: 'rgba(217, 119, 6, 0.4)',
    badge: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/60 dark:text-amber-300',
  },
  Attention: {
    fill: '#dc2626',
    ring: 'rgba(220, 38, 38, 0.45)',
    badge: 'bg-status-critical-bg text-status-critical dark:bg-red-900/60 dark:text-red-300',
  },
  Low: {
    fill: '#d97706',
    ring: 'rgba(217, 119, 6, 0.4)',
    badge: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/60 dark:text-amber-300',
  },
  High: {
    fill: '#d97706',
    ring: 'rgba(217, 119, 6, 0.4)',
    badge: 'bg-status-attention-bg text-status-attention dark:bg-amber-900/60 dark:text-amber-300',
  },
  Critical: {
    fill: '#dc2626',
    ring: 'rgba(220, 38, 38, 0.45)',
    badge: 'bg-status-critical-bg text-status-critical dark:bg-red-900/60 dark:text-red-300',
  },
};

const BodySystemsMap = memo(function BodySystemsMap({ bodySystems = [], activeSystem, onSelectSystem }) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredSystem, setHoveredSystem] = useState(null);

  if (!Array.isArray(bodySystems) || bodySystems.length === 0) {
    return null;
  }

  const systemMap = new Map(
    bodySystems.map((item) => [item.system?.toLowerCase(), item])
  );

  const inspectedName = hoveredSystem || activeSystem || bodySystems[0]?.system;
  const inspectedItem =
    systemMap.get(inspectedName?.toLowerCase()) || bodySystems[0];
  const inspectedTheme =
    STATUS_DOT[inspectedItem?.status] || STATUS_DOT.Normal;

  return (
    <div className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            Body Systems Map
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hover or tap an organ hotspot to inspect and filter parameters
          </p>
        </div>

        {activeSystem && (
          <button
            type="button"
            onClick={() => onSelectSystem(null)}
            className="rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-teal-200 dark:bg-teal-900/60 dark:text-brand-neon-teal"
          >
            Showing: {activeSystem} ×
          </button>
        )}
      </div>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-12">
        {/* Clean SVG human silhouette + organ hotspots */}
        <div className="flex justify-center md:col-span-5">
          <svg
            viewBox="0 0 220 260"
            className="h-60 w-52 select-none"
            role="img"
            aria-label="Interactive human body systems diagram"
          >
            {/* Head + Neck + Torso + Arms Silhouette */}
            <path
              d="M110 18 C96 18 87 28 87 42 C87 54 95 62 101 65 L101 74 C82 77 64 88 58 106 L44 156 C42 163 48 168 54 166 L68 122 L72 240 C72 246 78 248 84 248 L102 248 L106 182 L114 182 L118 248 L136 248 C142 248 148 246 148 240 L152 122 L166 166 C172 168 178 163 176 156 L162 106 C156 88 138 77 119 74 L119 65 C125 62 133 54 133 42 C133 28 124 18 110 18 Z"
              className="fill-teal-50/90 stroke-teal-300/80 dark:fill-white/5 dark:stroke-teal-400/35"
              strokeWidth="2"
            />

            {HOTSPOTS.map((spot) => {
              const info = systemMap.get(spot.system.toLowerCase());
              const status = info?.status || 'Normal';
              const colors = STATUS_DOT[status] || STATUS_DOT.Normal;
              const isActive =
                activeSystem?.toLowerCase() === spot.system.toLowerCase();
              const isHovered =
                hoveredSystem?.toLowerCase() === spot.system.toLowerCase();

              return (
                <g
                  key={spot.system}
                  transform={`translate(${spot.x}, ${spot.y})`}
                  className="cursor-pointer"
                  tabIndex={0}
                  role="button"
                  aria-label={`${spot.label}: ${status}. Click to filter parameters.`}
                  onMouseEnter={() => setHoveredSystem(spot.system)}
                  onMouseLeave={() => setHoveredSystem(null)}
                  onFocus={() => setHoveredSystem(spot.system)}
                  onBlur={() => setHoveredSystem(null)}
                  onClick={() =>
                    onSelectSystem(isActive ? null : spot.system)
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSystem(isActive ? null : spot.system);
                    }
                  }}
                >
                  {/* Soft pulsing outer halo */}
                  <motion.circle
                    r={isActive || isHovered ? 15 : 12}
                    fill={colors.ring}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: isHovered || isActive ? [1, 1.35, 1] : [1, 1.18, 1],
                            opacity: [0.5, 0.9, 0.5],
                          }
                    }
                    transition={{
                      duration: isHovered ? 1.1 : 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <circle
                    r={isActive ? 8 : 6.5}
                    fill={colors.fill}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Tooltip card + clickable system chips */}
        <div className="space-y-3 md:col-span-7">
          <AnimatePresence mode="wait">
            {inspectedItem && (
              <motion.div
                key={inspectedItem.system}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-teal-100 bg-white/85 p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {inspectedItem.system} System
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${inspectedTheme.badge}`}
                  >
                    {inspectedItem.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {inspectedItem.note}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-2">
            {bodySystems.map((item) => {
              const isActive =
                activeSystem?.toLowerCase() === item.system?.toLowerCase();
              const dot = STATUS_DOT[item.status] || STATUS_DOT.Normal;

              return (
                <button
                  key={item.system}
                  type="button"
                  onMouseEnter={() => setHoveredSystem(item.system)}
                  onMouseLeave={() => setHoveredSystem(null)}
                  onClick={() => onSelectSystem(isActive ? null : item.system)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-brand-teal bg-brand-teal text-white dark:border-brand-neon-teal dark:bg-brand-neon-teal dark:text-slate-950'
                      : 'border-slate-200 bg-white/80 text-slate-700 hover:border-teal-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: isActive ? '#ffffff' : dot.fill }}
                  />
                  <span>{item.system}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

export default BodySystemsMap;

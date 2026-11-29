import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Chip from './ui/Chip';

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
    tone: 'normal',
  },
  'Needs Attention': {
    fill: '#f59e0b',
    ring: 'rgba(245, 158, 11, 0.4)',
    tone: 'warning',
  },
  Watch: {
    fill: '#f59e0b',
    ring: 'rgba(245, 158, 11, 0.4)',
    tone: 'warning',
  },
  Attention: {
    fill: '#ef4444',
    ring: 'rgba(239, 68, 68, 0.45)',
    tone: 'critical',
  },
  Low: {
    fill: '#f59e0b',
    ring: 'rgba(245, 158, 11, 0.4)',
    tone: 'warning',
  },
  High: {
    fill: '#f59e0b',
    ring: 'rgba(245, 158, 11, 0.4)',
    tone: 'warning',
  },
  Critical: {
    fill: '#ef4444',
    ring: 'rgba(239, 68, 68, 0.45)',
    tone: 'critical',
  },
};

const BodySystemsMap = memo(function BodySystemsMap({
  bodySystems = [],
  activeSystem,
  onSelectSystem,
}) {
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
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
            Body Systems Map
          </h3>
          <p className="text-xs text-[var(--muted)]">
            Hover or tap an organ hotspot to inspect and filter parameters
          </p>
        </div>

        {activeSystem && (
          <Chip active onClick={() => onSelectSystem(null)} className="px-3 py-1 text-xs">
            Showing: {activeSystem} ×
          </Chip>
        )}
      </div>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <svg
            viewBox="0 0 220 260"
            className="h-60 w-52 select-none"
            role="img"
            aria-label="Interactive human body systems diagram"
          >
            <path
              d="M110 18 C96 18 87 28 87 42 C87 54 95 62 101 65 L101 74 C82 77 64 88 58 106 L44 156 C42 163 48 168 54 166 L68 122 L72 240 C72 246 78 248 84 248 L102 248 L106 182 L114 182 L118 248 L136 248 C142 248 148 246 148 240 L152 122 L166 166 C172 168 178 163 176 156 L162 106 C156 88 138 77 119 74 L119 65 C125 62 133 54 133 42 C133 28 124 18 110 18 Z"
              className="fill-indigo-50/90 stroke-indigo-300/80 dark:fill-white/5 dark:stroke-cyan-400/35"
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

        <div className="space-y-3 md:col-span-7">
          <AnimatePresence mode="wait">
            {inspectedItem && (
              <motion.div
                key={inspectedItem.system}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-4 dark:bg-white/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--text)]">
                    {inspectedItem.system} System
                  </p>
                  <Badge tone={inspectedTheme.tone}>{inspectedItem.status}</Badge>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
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
                <Chip
                  key={item.system}
                  active={isActive}
                  onMouseEnter={() => setHoveredSystem(item.system)}
                  onMouseLeave={() => setHoveredSystem(null)}
                  onClick={() => onSelectSystem(isActive ? null : item.system)}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: isActive ? '#ffffff' : dot.fill }}
                  />
                  <span>{item.system}</span>
                </Chip>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
});

export default BodySystemsMap;

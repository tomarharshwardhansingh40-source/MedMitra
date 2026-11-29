import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import AnimatedNumber from './ui/AnimatedNumber';
import Card from './ui/Card';

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const HealthScoreGauge = memo(function HealthScoreGauge({ score }) {
  const prefersReducedMotion = useReducedMotion();
  if (typeof score !== 'number') return null;

  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const dashOffset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <Card className="flex flex-col items-center justify-center text-center">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 100 100" className="-rotate-90 h-24 w-24">
          <defs>
            <linearGradient id="score-arc-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4f46e5" />
              <stop offset="0.55" stopColor="#7c3aed" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            strokeWidth="9"
            className="stroke-slate-200/75 dark:stroke-white/10"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="url(#score-arc-grad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: dashOffset }
                : { strokeDashoffset: CIRCUMFERENCE }
            }
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-[var(--text)]">
            <AnimatedNumber value={clamped} />
          </span>
          <span className="text-[10px] font-semibold text-[var(--muted)]">/ 100</span>
        </div>
      </div>

      <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
        Health Score
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--muted)]">
        Wellness indicator · Not a diagnosis
      </p>
    </Card>
  );
});

export default HealthScoreGauge;

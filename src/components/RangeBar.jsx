import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function parseNum(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw !== 'string') return null;
  const cleaned = raw.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  if (!cleaned) return null;
  const num = parseFloat(cleaned[0]);
  return Number.isFinite(num) ? num : null;
}

function resolveRange({ value, valueNum, referenceRange, refLow, refHigh }) {
  const numVal = typeof valueNum === 'number' && Number.isFinite(valueNum)
    ? valueNum
    : parseNum(value);

  if (numVal === null) return null;

  let low = typeof refLow === 'number' && Number.isFinite(refLow) ? refLow : null;
  let high = typeof refHigh === 'number' && Number.isFinite(refHigh) ? refHigh : null;

  if (low === null && high === null && referenceRange) {
    const str = String(referenceRange).replace(/,/g, '').trim();

    const between = str.match(/(-?\d+(?:\.\d+)?)\s*(?:-|–|—|\bto\b)\s*(-?\d+(?:\.\d+)?)/i);
    if (between) {
      low = parseFloat(between[1]);
      high = parseFloat(between[2]);
    } else {
      const lt = str.match(/^<\s*=?\s*(-?\d+(?:\.\d+)?)/);
      const gt = str.match(/^>\s*=?\s*(-?\d+(?:\.\d+)?)/);
      if (lt) {
        high = parseFloat(lt[1]);
      } else if (gt) {
        low = parseFloat(gt[1]);
      }
    }
  }

  if (low === null && high === null) return null;

  let pct;
  if (low !== null && high !== null) {
    const span = high - low || 1;
    if (numVal < low) {
      pct = 25 - ((low - numVal) / span) * 25;
    } else if (numVal > high) {
      pct = 75 + ((numVal - high) / span) * 25;
    } else {
      pct = 25 + ((numVal - low) / span) * 50;
    }
  } else if (low === null && high !== null) {
    const denom = Math.max(Math.abs(high), 1);
    if (numVal <= high) {
      pct = (numVal / denom) * 75;
    } else {
      pct = 75 + ((numVal - high) / denom) * 25;
    }
  } else {
    const denom = Math.max(Math.abs(low), 1);
    if (numVal >= low) {
      pct = 25 + ((numVal - low) / denom) * 50;
    } else {
      pct = (numVal / denom) * 25;
    }
  }

  return Math.max(2, Math.min(98, pct));
}

const MARKER_COLORS = {
  Normal: 'bg-status-normal',
  Low: 'bg-status-attention',
  High: 'bg-status-attention',
  Critical: 'bg-status-critical',
};

const RangeBar = memo(function RangeBar({
  value,
  valueNum,
  referenceRange,
  refLow,
  refHigh,
  status,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const targetPct = resolveRange({ value, valueNum, referenceRange, refLow, refHigh });

  if (targetPct === null) {
    return null;
  }

  const markerColor = MARKER_COLORS[status] || MARKER_COLORS.Normal;

  return (
    <div
      className={`relative h-1 w-[140px] shrink-0 overflow-visible rounded-full bg-slate-200/70 dark:bg-white/10 ${className}`}
      aria-hidden="true"
    >
      {/* Zones: 0-25% low (amber tint), 25-75% normal (green tint), 75-100% high (amber tint) */}
      <div className="flex h-full w-full overflow-hidden rounded-full">
        <div className="h-full w-1/4 bg-amber-500/20" />
        <div className="h-full w-1/2 bg-green-500/25" />
        <div className="h-full w-1/4 bg-amber-500/20" />
      </div>

      {/* Marker animated once on view using pure transform */}
      <motion.div
        initial={prefersReducedMotion ? { x: '0%' } : { x: '-100%' }}
        whileInView={{ x: '0%' }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        style={{ width: `${targetPct}%` }}
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center justify-end"
      >
        <span
          className={`h-2.5 w-2.5 translate-x-1/2 rounded-full ring-2 ring-[var(--surface)] ${markerColor}`}
        />
      </motion.div>
    </div>
  );
});

export default RangeBar;

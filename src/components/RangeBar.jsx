import { motion, useReducedMotion } from 'framer-motion';

function parseNumeric(raw) {
  if (typeof raw === 'number') return raw;
  if (typeof raw !== 'string') return NaN;
  const cleaned = raw.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return cleaned ? parseFloat(cleaned[0]) : NaN;
}

function computeMarkerPosition(value, referenceRange, status) {
  const numVal = parseNumeric(value);
  if (Number.isNaN(numVal) || !referenceRange) {
    if (status === 'Low') return 15;
    if (status === 'High') return 85;
    if (status === 'Critical') return 94;
    return 50;
  }

  const rangeStr = String(referenceRange).replace(/,/g, '');
  const betweenMatch = rangeStr.match(/(-?\d+(?:\.\d+)?)\s*[-–to]+\s*(-?\d+(?:\.\d+)?)/i);
  if (betweenMatch) {
    const min = parseFloat(betweenMatch[1]);
    const max = parseFloat(betweenMatch[2]);
    const span = max - min || 1;
    // Map [min, max] into the green middle band [25%, 75%]
    const pct = 25 + ((numVal - min) / span) * 50;
    return Math.max(5, Math.min(95, pct));
  }

  const ltMatch = rangeStr.match(/<\s*=?\s*(-?\d+(?:\.\d+)?)/);
  if (ltMatch) {
    const upper = parseFloat(ltMatch[1]) || 1;
    // Normal [0, upper] sits in [10%, 70%]
    const pct = 10 + (numVal / upper) * 60;
    return Math.max(6, Math.min(95, pct));
  }

  const gtMatch = rangeStr.match(/>\s*=?\s*(-?\d+(?:\.\d+)?)/);
  if (gtMatch) {
    const lower = parseFloat(gtMatch[1]) || 1;
    // Normal [lower, 2*lower] sits in [35%, 90%]
    const pct = 35 + ((numVal - lower) / Math.max(lower, 1)) * 45;
    return Math.max(6, Math.min(95, pct));
  }

  return status === 'Normal' ? 50 : status === 'Low' ? 15 : 85;
}

const MARKER_COLORS = {
  Normal: 'bg-status-normal ring-green-200',
  Low: 'bg-status-attention ring-amber-200',
  High: 'bg-status-attention ring-amber-200',
  Critical: 'bg-status-critical ring-red-200',
};

export default function RangeBar({ value, referenceRange, status }) {
  const prefersReducedMotion = useReducedMotion();
  const targetPct = computeMarkerPosition(value, referenceRange, status);
  const markerColor = MARKER_COLORS[status] || MARKER_COLORS.Normal;

  return (
    <div className="mt-3">
      <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
        <span>Ref: {referenceRange || 'Standard'}</span>
        <span>{status}</span>
      </div>

      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        {/* Visual reference zones: low / normal / high */}
        <div className="flex h-full w-full opacity-55">
          <div className="h-full w-1/4 bg-amber-200/80" />
          <div className="h-full w-1/2 bg-green-200/90" />
          <div className="h-full w-1/4 bg-amber-200/80" />
        </div>

        {/* Transform-only slide from left edge to target position */}
        <motion.div
          initial={prefersReducedMotion ? { x: '0%' } : { x: '-100%' }}
          whileInView={{ x: '0%' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          style={{ width: `${targetPct}%` }}
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center justify-end"
        >
          <span
            className={`h-3.5 w-3.5 translate-x-1/2 rounded-full border-2 border-white shadow-sm ring-2 ${markerColor}`}
          />
        </motion.div>
      </div>
    </div>
  );
}

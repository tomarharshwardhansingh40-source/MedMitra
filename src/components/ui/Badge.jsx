const TONES = {
  normal:
    'bg-status-normal-bg text-status-normal dark:text-green-300',
  warning:
    'bg-status-attention-bg text-amber-700 dark:text-amber-300',
  critical:
    'bg-status-critical-bg text-status-critical dark:text-red-300',
  brand:
    'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-cyan-300',
  neutral:
    'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300',
};

export default function Badge({ tone = 'brand', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        TONES[tone] || TONES.brand
      } ${className}`}
    >
      {children}
    </span>
  );
}

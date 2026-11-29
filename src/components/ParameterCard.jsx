import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Check, ChevronDown, Copy, MessageCircle } from 'lucide-react';
import RangeBar from './RangeBar';

export function getParamAnchorId(name) {
  return (
    'param-' +
    String(name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  );
}

const DOT_COLOR = {
  Normal: 'bg-status-normal',
  Low: 'bg-status-attention',
  High: 'bg-status-attention',
  Critical: 'bg-status-critical',
};

const STATUS_TEXT = {
  Normal: 'text-status-normal',
  Low: 'text-amber-600 dark:text-amber-400',
  High: 'text-amber-600 dark:text-amber-400',
  Critical: 'text-status-critical',
};

const ParameterCard = memo(function ParameterCard({
  parameter,
  onAskAi,
  isHighlighted = false,
  expandSignal = 0,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (expandSignal > 0) {
      setExpanded(true);
    }
  }, [expandSignal]);

  const dotClass = DOT_COLOR[parameter.status] || DOT_COLOR.Normal;
  const statusTextClass = STATUS_TEXT[parameter.status] || STATUS_TEXT.Normal;
  const anchorId = getParamAnchorId(parameter.name);

  const handleCopy = async (e) => {
    e.stopPropagation();
    const text = `${parameter.name}: ${parameter.value} ${parameter.unit || ''} (Ref: ${
      parameter.referenceRange || 'Standard'
    }) — ${parameter.status}`;
    try {
      await navigator.clipboard.writeText(text.trim());
      setCopied(true);
      toast.success('Copied test value');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Unable to copy');
    }
  };

  return (
    <div
      id={anchorId}
      className={`cv-auto scroll-mt-24 rounded-lg transition-colors duration-300 ${
        isHighlighted
          ? 'bg-indigo-50/80 ring-1 ring-indigo-300 dark:bg-indigo-500/15 dark:ring-indigo-400/50'
          : ''
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex min-h-[56px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-slate-100/50 focus:outline-none dark:hover:bg-white/[0.03] sm:px-2"
      >
        {/* Left: Status dot + Test name (+ mobile ref hint) */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[var(--text)]">
              {parameter.name}
            </p>
            {parameter.referenceRange && (
              <p className="text-[11px] text-[var(--muted)] sm:hidden">
                Ref {parameter.referenceRange}
              </p>
            )}
          </div>
        </div>

        {/* Middle/Right: Value + Unit, Slim inline RangeBar on desktop, Status text, Chevron */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <div className="text-right">
            <span className="text-sm font-medium text-[var(--text)]">{parameter.value}</span>{' '}
            <span className="text-xs text-[var(--muted)]">{parameter.unit}</span>
          </div>

          <div className="hidden sm:block">
            <RangeBar
              value={parameter.value}
              valueNum={parameter.valueNum}
              referenceRange={parameter.referenceRange}
              refLow={parameter.refLow}
              refHigh={parameter.refHigh}
              status={parameter.status}
            />
          </div>

          <span className={`w-14 text-right text-xs font-semibold ${statusTextClass}`}>
            {parameter.status}
          </span>

          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.18 }}
            className="text-[var(--muted)]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="row-details"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="space-y-2 pb-4 pl-6 pr-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
          >
            {parameter.referenceRange && (
              <p>
                <span className="font-semibold text-[var(--text)]">Reference range: </span>
                <span>
                  {parameter.referenceRange} {parameter.unit}
                </span>
              </p>
            )}

            {parameter.meaning && (
              <p>
                <span className="font-semibold text-[var(--text)]">What it measures: </span>
                <span>{parameter.meaning}</span>
              </p>
            )}

            {parameter.whatItMeansForYou && (
              <p className="text-[var(--text)]">
                <span className="font-semibold">What it means for you: </span>
                <span>{parameter.whatItMeansForYou}</span>
              </p>
            )}

            <div className="no-print flex flex-wrap items-center gap-4 pt-1">
              {onAskAi && (
                <button
                  type="button"
                  onClick={() => onAskAi(parameter)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-800 dark:text-cyan-300 dark:hover:text-cyan-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask AI about this</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-status-normal" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default ParameterCard;

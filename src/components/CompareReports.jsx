import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowDown,
  ArrowUp,
  GitCompare,
  Loader2,
  Minus,
  UploadCloud,
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { analyzeReport, compareReports } from '../lib/api';
import { blobToBase64, downscaleImageToJpeg } from '../lib/imageUtils';

const OUTCOME_STYLE = {
  improved:
    'border-green-200 bg-status-normal-bg text-status-normal dark:border-green-800/60 dark:text-green-300',
  worsened:
    'border-red-200 bg-status-critical-bg text-status-critical dark:border-red-800/60 dark:text-red-300',
  unchanged:
    'border-[var(--border)] bg-slate-50 text-[var(--muted)] dark:bg-white/5',
};

export default function CompareReports({ currentAnalysis, previousAnalysis, language }) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [comparison, setComparison] = useState(null);

  const runComparison = async (olderAnalysis) => {
    setLoading(true);
    try {
      const result = await compareReports({
        oldAnalysis: olderAnalysis,
        newAnalysis: currentAnalysis,
        language,
      });
      setComparison(result);
    } catch {
      toast.error('Could not compare reports right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleOlderFileUpload = async (e) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    const ext = rawFile.name?.split('.').pop()?.toLowerCase();
    const isPdf = rawFile.type === 'application/pdf' || ext === 'pdf';
    if (isPdf && rawFile.size > 4 * 1024 * 1024) {
      toast.error('PDF must be 4MB or smaller.');
      return;
    }

    setLoading(true);
    try {
      let fileBase64;
      let mimeType;
      if (isPdf) {
        fileBase64 = await blobToBase64(rawFile);
        mimeType = 'application/pdf';
      } else {
        const optimized = await downscaleImageToJpeg(rawFile, 1600, 0.8);
        fileBase64 = optimized.fileBase64;
        mimeType = optimized.mimeType;
      }

      const olderRes = await analyzeReport({ fileBase64, mimeType, language });
      await runComparison(olderRes.data);
    } catch (err) {
      toast.error(err?.message || 'Could not process the older report.');
      setLoading(false);
    }
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
            <GitCompare className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
              Compare Reports
            </h3>
            <p className="text-xs text-[var(--muted)]">
              See what improved or changed since a previous report
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          {open ? 'Hide compare' : 'Compare with an older report'}
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-4 border-t border-[var(--border)] pt-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <label className="brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110 sm:text-sm">
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <UploadCloud className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{loading ? 'Comparing...' : 'Upload older report'}</span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleOlderFileUpload}
                  disabled={loading}
                  className="sr-only"
                />
              </label>

              {previousAnalysis && (
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={loading}
                  onClick={() => runComparison(previousAnalysis)}
                >
                  Use previous report in this session
                </Button>
              )}
            </div>

            {comparison && (
              <div className="space-y-3">
                {(comparison.summary || comparison.trendSummary) && (
                  <div className="rounded-2xl border border-[var(--border)] bg-indigo-50/50 p-3.5 text-xs font-medium text-[var(--text)] dark:bg-white/5 sm:text-sm">
                    {comparison.overallTrend && (
                      <Badge tone="brand" className="mr-2">
                        {comparison.overallTrend}
                      </Badge>
                    )}
                    <span>{comparison.summary || comparison.trendSummary}</span>
                  </div>
                )}

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {(comparison.changes || []).map((item, idx) => {
                    const verdict = item.verdict || item.outcome || 'Unchanged';
                    const key = verdict.toLowerCase();
                    const style = OUTCOME_STYLE[key] || OUTCOME_STYLE.unchanged;
                    const ArrowIcon =
                      item.direction === 'up'
                        ? ArrowUp
                        : item.direction === 'down'
                          ? ArrowDown
                          : Minus;

                    return (
                      <div
                        key={`${item.name}-${idx}`}
                        className={`flex items-center justify-between gap-3 rounded-2xl border p-3 ${style}`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold sm:text-sm">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[11px] opacity-85 sm:text-xs">
                            {item.oldValue} → {item.newValue} {item.unit || ''}
                          </p>
                        </div>

                        <motion.span
                          initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: idx * 0.04 }}
                          className="flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold capitalize dark:bg-[#0a0a1f]/70"
                        >
                          <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{verdict}</span>
                        </motion.span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

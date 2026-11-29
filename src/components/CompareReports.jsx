import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import imageCompression from 'browser-image-compression';
import toast from 'react-hot-toast';
import {
  ArrowDown,
  ArrowUp,
  GitCompare,
  Loader2,
  Minus,
  UploadCloud,
} from 'lucide-react';
import { analyzeReport, compareReports } from '../lib/api';

function readBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const str = typeof reader.result === 'string' ? reader.result : '';
      resolve(str.includes(',') ? str.split(',')[1] : str);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

const OUTCOME_STYLE = {
  improved:
    'border-green-200 bg-green-50/90 text-status-normal dark:border-green-800/60 dark:bg-green-950/35 dark:text-green-300',
  worsened:
    'border-red-200 bg-red-50/90 text-status-critical dark:border-red-800/60 dark:bg-red-950/35 dark:text-red-300',
  unchanged:
    'border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300',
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
      let finalFile = rawFile;
      if (!isPdf) {
        finalFile = await imageCompression(rawFile, {
          maxSizeMB: 2.8,
          maxWidthOrHeight: 2048,
          useWebWorker: true,
        });
      }
      const fileBase64 = await readBase64(finalFile);
      const mimeType = isPdf ? 'application/pdf' : rawFile.type || 'image/jpeg';

      const olderRes = await analyzeReport({ fileBase64, mimeType, language });
      await runComparison(olderRes.data);
    } catch (err) {
      toast.error(err?.message || 'Could not process the older report.');
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
            <GitCompare className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              Compare Reports
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              See what improved or changed since a previous report
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="rounded-xl border border-teal-200 bg-brand-mint-soft px-3.5 py-2 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint dark:border-white/15 dark:bg-white/5 dark:text-brand-neon-teal"
        >
          {open ? 'Hide compare' : 'Compare with an older report'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-4 border-t border-slate-200/70 pt-4 dark:border-white/10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-teal px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark sm:text-sm">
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
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => runComparison(previousAnalysis)}
                  className="rounded-xl border border-teal-200 bg-white/80 px-4 py-2.5 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-brand-neon-teal sm:text-sm"
                >
                  Use previous report in this session
                </button>
              )}
            </div>

            {comparison && (
              <div className="space-y-3">
                {(comparison.summary || comparison.trendSummary) && (
                  <div className="rounded-xl bg-brand-mint-soft/80 p-3 text-xs font-medium text-teal-950 dark:bg-teal-950/40 dark:text-teal-100 sm:text-sm">
                    {comparison.overallTrend && (
                      <span className="mr-2 inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-brand-teal-dark dark:bg-slate-900/70 dark:text-brand-neon-teal">
                        {comparison.overallTrend}
                      </span>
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
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${style}`}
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
                          className="flex items-center gap-1 rounded-full bg-white/75 px-2.5 py-1 text-[11px] font-semibold capitalize dark:bg-slate-900/60"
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
    </div>
  );
}

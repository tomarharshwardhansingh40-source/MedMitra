import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FileText,
  Loader2,
  Lock,
  RotateCcw,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import EmptyIllustration from './ui/EmptyIllustration';
import Button from './ui/Button';
import Card from './ui/Card';
import Tabs from './ui/Tabs';
import { blobToBase64, downscaleImageToJpeg } from '../lib/imageUtils';

const LANGUAGES = [
  'English',
  'Hindi',
  'Hinglish',
  'Marathi',
  'Tamil',
  'Bengali',
  'Gujarati',
];
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const WARN_PDF_BYTES = 3 * 1024 * 1024;
const MAX_PDF_BYTES = 4 * 1024 * 1024;

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function UploadCard({
  onAnalyze,
  onTrySample,
  onRetry,
  loading,
  error,
  language,
  onLanguageChange,
}) {
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [preparingFile, setPreparingFile] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const clearFile = useCallback(() => {
    setSelectedFile((prev) => {
      if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
      return null;
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const processFile = useCallback(async (rawFile) => {
    if (!rawFile) return;

    const ext = rawFile.name?.split('.').pop()?.toLowerCase();
    const isPdf = rawFile.type === 'application/pdf' || ext === 'pdf';
    const isValidImage =
      ['image/jpeg', 'image/png', 'image/webp'].includes(rawFile.type) ||
      ['jpg', 'jpeg', 'png', 'webp'].includes(ext);

    if (!isPdf && !isValidImage && !ACCEPTED_TYPES.includes(rawFile.type)) {
      toast.error('Please upload a JPG, PNG, WEBP image or a PDF file.');
      return;
    }

    if (isPdf && rawFile.size > MAX_PDF_BYTES) {
      toast.error('PDF must be 4MB or smaller.');
      return;
    }

    if (isPdf && rawFile.size > WARN_PDF_BYTES) {
      toast('Large PDF (>3 MB) may take a little longer to analyze.', {
        icon: '⚠️',
      });
    }

    setPreparingFile(true);
    try {
      if (isPdf) {
        const fileBase64 = await blobToBase64(rawFile);
        setSelectedFile((prev) => {
          if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
          return {
            name: rawFile.name,
            size: rawFile.size,
            mimeType: 'application/pdf',
            isPdf: true,
            previewUrl: null,
            fileBase64,
          };
        });
      } else {
        const optimized = await downscaleImageToJpeg(rawFile, 1600, 0.8);
        setSelectedFile((prev) => {
          if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
          return {
            name: rawFile.name,
            size: optimized.size,
            mimeType: optimized.mimeType,
            isPdf: false,
            previewUrl: optimized.previewUrl,
            fileBase64: optimized.fileBase64,
          };
        });
      }
    } catch {
      toast.error('Could not process that file. Please try another.');
    } finally {
      setPreparingFile(false);
    }
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile || loading || preparingFile) return;

    onAnalyze({
      file: selectedFile,
      fileBase64: selectedFile.fileBase64,
      mimeType: selectedFile.mimeType,
      language,
      age,
      gender,
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <Card padding="p-5 sm:p-8" className="rounded-3xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[var(--text)] sm:text-2xl">
              Upload your medical report
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">
              Supports lab photos &amp; PDFs (JPG, PNG, WEBP, PDF)
            </p>
          </div>

          {onTrySample && (
            <Button variant="secondary" size="sm" onClick={onTrySample}>
              <Sparkles className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
              <span>Try sample report</span>
            </Button>
          )}
        </div>

        {/* Drag & drop zone */}
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          animate={
            isDragging && !prefersReducedMotion
              ? { scale: [1, 1.01, 1] }
              : { scale: 1 }
          }
          transition={
            isDragging && !prefersReducedMotion
              ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
          className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-colors duration-300 sm:p-8 ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/80 ring-4 ring-indigo-200/70 dark:bg-indigo-500/15 dark:ring-indigo-500/30'
              : selectedFile
                ? 'border-indigo-300 bg-indigo-50/35 dark:border-indigo-500/40 dark:bg-indigo-500/10'
                : 'border-[var(--border)] bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/30 dark:bg-white/[0.03] dark:hover:border-cyan-400/50 dark:hover:bg-white/[0.06]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
            onChange={(e) => processFile(e.target.files?.[0])}
            className="sr-only"
            id="report-file-input"
          />

          <AnimatePresence mode="wait">
            {!selectedFile ? (
              <motion.label
                key="dropzone-empty"
                htmlFor="report-file-input"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex cursor-pointer flex-col items-center justify-center gap-3"
              >
                <motion.div
                  animate={
                    isDragging && !prefersReducedMotion
                      ? { y: [0, -8, 0] }
                      : { y: 0 }
                  }
                  transition={
                    isDragging && !prefersReducedMotion
                      ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }
                      : { type: 'spring', stiffness: 300, damping: 20 }
                  }
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-sm dark:bg-indigo-500/20 dark:text-cyan-300"
                >
                  {preparingFile ? (
                    <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
                  ) : (
                    <UploadCloud className="h-7 w-7" aria-hidden="true" />
                  )}
                </motion.div>

                <div>
                  <p className="text-sm font-semibold text-[var(--text)] sm:text-base">
                    {preparingFile
                      ? 'Optimizing image...'
                      : isDragging
                        ? 'Drop your report right here'
                        : 'Drag & drop your report, or tap to browse'}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Images auto-resized under 1MB · PDFs up to 3MB recommended (4MB max)
                  </p>
                </div>
              </motion.label>
            ) : (
              <motion.div
                key="dropzone-preview"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left shadow-sm sm:p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  {selectedFile.isPdf ? (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                      <FileText className="h-7 w-7" aria-hidden="true" />
                    </div>
                  ) : (
                    <img
                      src={selectedFile.previewUrl}
                      alt={selectedFile.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-[var(--border)] object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                      {selectedFile.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">
                      {selectedFile.isPdf ? 'PDF Document' : 'JPEG Optimized'} ·{' '}
                      {formatBytes(selectedFile.size)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={clearFile}
                  disabled={loading}
                  aria-label="Remove file"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:bg-red-50 hover:text-status-critical disabled:opacity-50 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-red-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Language pill toggle + optional age/gender */}
        <div className="mt-6 grid gap-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              Explanation Language
            </label>
            <Tabs
              items={LANGUAGES}
              value={language}
              onChange={onLanguageChange}
              variant="pill"
              layoutId="language-pill"
              ariaLabel="Explanation language"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:col-span-5">
            <div>
              <label
                htmlFor="patient-age"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
              >
                Age <span className="font-normal lowercase opacity-75">(optional)</span>
              </label>
              <input
                id="patient-age"
                type="number"
                min="1"
                max="120"
                placeholder="e.g. 34"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-indigo-500 focus:bg-[var(--surface)] focus:outline-none dark:bg-white/5"
              />
            </div>

            <div>
              <label
                htmlFor="patient-gender"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
              >
                Gender <span className="font-normal lowercase opacity-75">(optional)</span>
              </label>
              <select
                id="patient-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:bg-[var(--surface)] focus:outline-none dark:bg-[#12122d]"
              >
                <option value="">Select</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Inline error / timeout retry state */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-4 rounded-2xl border border-red-200 bg-status-critical-bg p-3 text-center dark:border-red-900"
            >
              <EmptyIllustration
                variant="error"
                title={error}
                subtitle="Please ensure the report photo or PDF is clear, or tap retry."
              />
              {onRetry && selectedFile && (
                <Button size="sm" onClick={onRetry} className="mb-2">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Try again</span>
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit + privacy note */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-5 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <Lock className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            <span>Processed securely. Your report is never stored.</span>
          </p>

          <Button
            type="submit"
            size="lg"
            disabled={!selectedFile || loading || preparingFile}
            className="w-full sm:w-auto"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{loading ? 'Explaining...' : 'Explain my report'}</span>
          </Button>
        </div>
      </Card>
    </motion.form>
  );
}

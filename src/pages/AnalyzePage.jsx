import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Loader2,
  Lock,
  RotateCcw,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import EmptyIllustration from '../components/ui/EmptyIllustration';
import ScanLoader from '../components/ScanLoader';
import { blobToBase64, downscaleImageToJpeg } from '../lib/imageUtils';
import { useReport } from '../context/ReportContext';

const WIZARD_STEPS = [
  { num: 1, label: 'Upload' },
  { num: 2, label: 'Language & details' },
  { num: 3, label: 'Review & explain' },
];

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

export default function AnalyzePage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef(null);

  const {
    language,
    setLanguage,
    analyze,
    retry,
    loadSample,
    loading,
    stage,
    error,
    clearError,
  } = useReport();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const canReachStep = (targetStep) => {
    if (loading) return false;
    if (targetStep === 1) return true;
    return Boolean(selectedFile) && !preparingFile;
  };

  const goToStep = (nextStep) => {
    if (!canReachStep(nextStep)) return;
    setDirection(nextStep >= step ? 1 : -1);
    setStep(nextStep);
  };
  const [preparingFile, setPreparingFile] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const clearFile = useCallback(() => {
    clearError();
    setSelectedFile((prev) => {
      if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
      return null;
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [clearError]);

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
      toast('Large PDF (>3 MB) may take a little longer to analyze.', { icon: '⚠️' });
    }

    setPreparingFile(true);
    clearError();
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
        const optimized = await downscaleImageToJpeg(rawFile, 1024, 0.74);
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

  const handleExplain = async () => {
    if (!selectedFile || loading || preparingFile) return;
    const res = await analyze({
      file: selectedFile,
      fileBase64: selectedFile.fileBase64,
      mimeType: selectedFile.mimeType,
      language,
      age,
      gender,
    });
    if (res) {
      navigate('/report');
    }
  };

  const handleRetry = async () => {
    const res = await retry();
    if (res) {
      navigate('/report');
    }
  };

  const handleSample = () => {
    loadSample();
    navigate('/report');
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
            Step {step} of 3
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Analyze your report
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Upload a clear lab photo or PDF. Never stored on our servers.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleSample}>
          Try sample report
        </Button>
      </div>

      {/* Minimal hairline progress stepper */}
      <ol
        aria-label="Upload wizard steps"
        className="mt-8 grid grid-cols-3 gap-2 border-y border-[var(--border)] py-3"
      >
        {WIZARD_STEPS.map((s) => {
          const isDone = step > s.num;
          const isCurrent = step === s.num;
          const clickable = canReachStep(s.num);
          return (
            <li key={s.num}>
              <button
                type="button"
                disabled={!clickable}
                onClick={() => goToStep(s.num)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`flex min-h-[44px] w-full items-center gap-2 rounded-xl px-1.5 py-1 text-left text-xs font-medium transition-colors sm:text-sm ${
                  isCurrent
                    ? 'font-bold text-indigo-600 dark:text-cyan-400'
                    : isDone
                      ? 'text-status-normal hover:text-green-700 dark:hover:text-green-300'
                      : clickable
                        ? 'text-[var(--text)] hover:text-indigo-600 dark:hover:text-cyan-400'
                        : 'cursor-not-allowed text-[var(--muted)] opacity-60'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCurrent
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : isDone
                        ? 'bg-status-normal text-white'
                        : 'border border-[var(--border)] text-[var(--muted)]'
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : s.num}
                </span>
                <span className="truncate">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8">
        {loading ? (
          <ScanLoader key="wizard-loader" file={selectedFile} stage={stage} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`wizard-step-${step}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * 16 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -direction * 16 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Card padding="p-6 sm:p-8" className="rounded-2xl">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
                      1. Upload your lab report
                    </h2>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      JPG, PNG, WEBP images (auto-resized under 1 MB) or PDFs up to 4 MB.
                    </p>
                  </div>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`relative rounded-xl border border-dashed p-6 text-center transition-colors sm:p-10 ${
                      isDragging
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/10'
                        : selectedFile
                          ? 'border-indigo-300 bg-indigo-50/30 dark:border-indigo-500/40 dark:bg-indigo-500/10'
                          : 'border-[var(--border)] bg-slate-50/60 hover:border-indigo-400 dark:bg-white/[0.02]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                      onChange={(e) => processFile(e.target.files?.[0])}
                      className="sr-only"
                      id="wizard-file-input"
                    />

                    {!selectedFile ? (
                      <label
                        htmlFor="wizard-file-input"
                        className="flex cursor-pointer flex-col items-center justify-center gap-3"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-cyan-400">
                          {preparingFile ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                          ) : (
                            <UploadCloud className="h-6 w-6" />
                          )}
                        </div>
                        <p className="text-sm font-medium text-[var(--text)] sm:text-base">
                          {preparingFile
                            ? 'Optimizing image...'
                            : 'Drag & drop your report, or tap to browse'}
                        </p>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left">
                        <div className="flex min-w-0 items-center gap-3.5">
                          {selectedFile.isPdf ? (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-cyan-400">
                              <FileText className="h-6 w-6" />
                            </div>
                          ) : (
                            <img
                              src={selectedFile.previewUrl}
                              alt={selectedFile.name}
                              className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border)] object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[var(--text)]">
                              {selectedFile.name}
                            </p>
                            <p className="text-xs text-[var(--muted)]">
                              {selectedFile.isPdf ? 'PDF' : 'JPEG Optimized'} ·{' '}
                              {formatBytes(selectedFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearFile}
                          aria-label="Remove file"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-red-50 hover:text-status-critical dark:bg-white/10"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div >

                  <div className="flex justify-end">
                    <Button
                      disabled={!selectedFile || preparingFile}
                      onClick={() => goToStep(2)}
                    >
                      <span>Next: Language &amp; details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
                      2. Choose language &amp; optional details
                    </h2>
                    <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                      Helps tailor plain-language explanations and adult reference context.
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Explanation Language
                    </label>
                    <Tabs
                      items={LANGUAGES}
                      value={language}
                      onChange={setLanguage}
                      variant="pill"
                      layoutId="wizard-lang-pill"
                      ariaLabel="Explanation language"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="wizard-age"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                      >
                        Age <span className="font-normal lowercase opacity-75">(optional)</span>
                      </label>
                      <input
                        id="wizard-age"
                        type="number"
                        min="1"
                        max="120"
                        placeholder="e.g. 34"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-white/5"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="wizard-gender"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                      >
                        Gender <span className="font-normal lowercase opacity-75">(optional)</span>
                      </label>
                      <select
                        id="wizard-gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-[#12151d]"
                      >
                        <option value="">Select</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-between gap-3">
                    <Button variant="secondary" onClick={() => goToStep(1)}>
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </Button>
                    <Button onClick={() => goToStep(3)}>
                      <span>Next: Review &amp; explain</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
                      3. Review &amp; explain
                    </h2>
                    <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                      Confirm your settings before generating your report breakdown.
                    </p>
                  </div>

                  <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-indigo-50/40 p-4 dark:bg-white/5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-[var(--muted)]">Selected File</p>
                      <p className="mt-0.5 truncate text-sm font-bold text-[var(--text)]">
                        {selectedFile?.name} ({formatBytes(selectedFile?.size)})
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--muted)]">Language</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--text)]">{language}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--muted)]">Age &amp; Gender</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--text)]">
                        {age || 'Not specified'} · {gender || 'Not specified'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--muted)]">Privacy</p>
                      <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-indigo-700 dark:text-cyan-300">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Never stored
                      </p>
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-status-critical-bg p-3 text-center dark:border-red-900">
                      <EmptyIllustration
                        variant="error"
                        title={error}
                        subtitle="Please check the report image/PDF or retry."
                      />
                      <Button size="sm" onClick={handleRetry} className="mb-2">
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Try again</span>
                      </Button>
                    </div>
                  )}

                  <div className="flex flex-wrap justify-between gap-3">
                    <Button variant="secondary" onClick={() => goToStep(2)}>
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </Button>
                    <Button
                      size="lg"
                      disabled={!selectedFile || preparingFile || loading}
                      onClick={handleExplain}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Explain my report</span>
                    </Button>
                  </div>
                </div>
              )}
              </Card>
            </motion.div>
        </AnimatePresence>
        )}
      </div>
    </div>
  );
}

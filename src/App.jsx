import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadCard from './components/UploadCard';
import ScanLoader from './components/ScanLoader';
import Footer from './components/Footer';
import DisclaimerBar from './components/DisclaimerBar';
import { useAnalyze } from './hooks/useAnalyze';

export default function App() {
  const { analyze, reset, loading, error, data, isMock } = useAnalyze();
  const [activeFile, setActiveFile] = useState(null);

  const handleAnalyze = async ({ file, fileBase64, mimeType, language, age, gender }) => {
    setActiveFile(file);
    await analyze({ fileBase64, mimeType, language, age, gender });
  };

  const handleReset = () => {
    setActiveFile(null);
    reset();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Toaster
          position="top-center"
          toastOptions={{
            className: 'rounded-2xl font-sans text-sm shadow-card',
          }}
        />

        <Navbar />

        <main className="flex-1">
          <Hero />

          <section
            id="upload-section"
            className="mx-auto max-w-4xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14"
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <ScanLoader key="scan-loader" file={activeFile} />
              ) : data ? (
                <motion.div
                  key="result-preview"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="rounded-2xl border border-teal-100 bg-white p-6 shadow-card sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-teal-900">
                        {data.overallStatus}
                        {isMock ? ' · Demo' : ''}
                      </span>
                      <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                        {data.reportType}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-teal-200 bg-brand-mint-soft px-4 py-2 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint sm:text-sm"
                    >
                      Analyze Another Report
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {data.patientSummary}
                  </p>
                </motion.div>
              ) : (
                <UploadCard
                  key="upload-card"
                  onAnalyze={handleAnalyze}
                  loading={loading}
                  error={error}
                />
              )}
            </AnimatePresence>
          </section>
        </main>

        <Footer />
        <DisclaimerBar />
      </div>
    </MotionConfig>
  );
}

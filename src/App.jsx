import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadCard from './components/UploadCard';
import ScanLoader from './components/ScanLoader';
import ResultsDashboard from './components/ResultsDashboard';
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
            className="mx-auto max-w-5xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14"
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <ScanLoader key="scan-loader" file={activeFile} />
              ) : data ? (
                <ResultsDashboard
                  key="results-dashboard"
                  data={data}
                  isMock={isMock}
                  onReset={handleReset}
                />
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

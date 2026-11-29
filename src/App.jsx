import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadCard from './components/UploadCard';
import ScanLoader from './components/ScanLoader';
import ResultsDashboard from './components/ResultsDashboard';
import ChatPanel from './components/ChatPanel';
import Footer from './components/Footer';
import DisclaimerBar from './components/DisclaimerBar';
import { useAnalyze } from './hooks/useAnalyze';

export default function App() {
  const { analyze, loadSample, reset, loading, error, data, isMock } = useAnalyze();
  const [activeFile, setActiveFile] = useState(null);
  const [language, setLanguage] = useState('English');
  const [darkMode, setDarkMode] = useState(false);

  const handleAnalyze = async ({ file, fileBase64, mimeType, language: lang, age, gender }) => {
    setActiveFile(file);
    setLanguage(lang);
    await analyze({ fileBase64, mimeType, language: lang, age, gender });
  };

  const handleTrySample = () => {
    setActiveFile(null);
    loadSample();
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReset = () => {
    setActiveFile(null);
    reset();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={darkMode ? 'dark' : ''}>
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
          <Toaster
            position="top-center"
            toastOptions={{
              className: 'rounded-2xl font-sans text-sm shadow-card',
            }}
          />

          <Navbar
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          />

          <main className="flex-1">
            <Hero onTrySample={handleTrySample} />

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
                    language={language}
                    onReset={handleReset}
                  />
                ) : (
                  <UploadCard
                    key="upload-card"
                    onAnalyze={handleAnalyze}
                    onTrySample={handleTrySample}
                    loading={loading}
                    error={error}
                    language={language}
                    onLanguageChange={setLanguage}
                  />
                )}
              </AnimatePresence>
            </section>
          </main>

          {data && <ChatPanel reportSummary={data.patientSummary} language={language} />}

          <Footer />
          <DisclaimerBar />
        </div>
      </div>
    </MotionConfig>
  );
}

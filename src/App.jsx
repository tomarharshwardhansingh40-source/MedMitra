import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { Toaster } from 'react-hot-toast';
import AuroraBackground from './components/AuroraBackground';
import ScrollProgressBar from './components/ScrollProgressBar';
import CursorSpotlight from './components/CursorSpotlight';
import WelcomeOverlay from './components/WelcomeOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadCard from './components/UploadCard';
import ScanLoader from './components/ScanLoader';
import ResultSkeletons from './components/ResultSkeletons';
import SectionReveal from './components/ui/SectionReveal';
import { auroraToastOptions } from './components/ui/toastConfig';
import Footer from './components/Footer';
import DisclaimerBar from './components/DisclaimerBar';
import { useAnalyze } from './hooks/useAnalyze';
import { warmServer } from './lib/api';

const ResultsDashboard = lazy(() => import('./components/ResultsDashboard'));
const ChatPanel = lazy(() => import('./components/ChatPanel'));

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef(null);

  const {
    analyze,
    retry,
    loadSample,
    reset,
    loading,
    insightsLoading,
    stage,
    error,
    data,
    isMock,
  } = useAnalyze();
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [activeFile, setActiveFile] = useState(null);
  const [previousAnalysis, setPreviousAnalysis] = useState(null);
  const [language, setLanguage] = useState('English');

  // Respect system preference, remembered in memory only
  const [darkMode, setDarkMode] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [manualThemeOverride, setManualThemeOverride] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!manualThemeOverride) setDarkMode(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [manualThemeOverride]);

  useEffect(() => {
    warmServer();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollToUpload = useCallback(() => {
    const el = document.getElementById('upload-section');
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAnalyze = async ({ file, fileBase64, mimeType, language: lang, age, gender }) => {
    if (data) setPreviousAnalysis(data);
    setActiveFile(file);
    setLanguage(lang);
    await analyze({ fileBase64, mimeType, language: lang, age, gender });
  };

  const handleTrySample = () => {
    setWelcomeOpen(false);
    if (data) setPreviousAnalysis(data);
    setActiveFile(null);
    loadSample();
    scrollToUpload();
  };

  const handleReset = () => {
    if (data) setPreviousAnalysis(data);
    setActiveFile(null);
    reset();
  };

  const rootClassName = [
    darkMode ? 'dark' : '',
    largeText ? 'large-text' : '',
    highContrast ? 'high-contrast' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <MotionConfig reducedMotion="user">
      <div className={rootClassName}>
        <div className="app-shell relative flex min-h-screen flex-col transition-colors duration-300">
          <AuroraBackground />
          <ScrollProgressBar />
          <CursorSpotlight />

          <WelcomeOverlay
            open={welcomeOpen}
            onClose={() => setWelcomeOpen(false)}
            onTrySample={handleTrySample}
          />

          <Toaster position="top-center" toastOptions={auroraToastOptions} />

          <Navbar
            darkMode={darkMode}
            onToggleDarkMode={() => {
              setManualThemeOverride(true);
              setDarkMode((prev) => !prev);
            }}
            largeText={largeText}
            onToggleLargeText={() => setLargeText((prev) => !prev)}
            highContrast={highContrast}
            onToggleHighContrast={() => setHighContrast((prev) => !prev)}
            onScrollToUpload={scrollToUpload}
          />

          <main className="relative z-20 flex-1">
            <Hero onTrySample={handleTrySample} onScrollToUpload={scrollToUpload} />

            <SectionReveal className="mx-auto max-w-5xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
              <section id="upload-section">
                <AnimatePresence mode="wait">
                  {loading ? (
                    <ScanLoader key="scan-loader" file={activeFile} stage={stage} />
                  ) : data ? (
                    <Suspense key="results-suspense" fallback={<ResultSkeletons />}>
                      <ResultsDashboard
                        key="results-dashboard"
                        data={data}
                        previousAnalysis={previousAnalysis}
                        isMock={isMock}
                        insightsLoading={insightsLoading}
                        language={language}
                        onReset={handleReset}
                      />
                    </Suspense>
                  ) : (
                    <UploadCard
                      key="upload-card"
                      onAnalyze={handleAnalyze}
                      onTrySample={handleTrySample}
                      onRetry={retry}
                      loading={loading}
                      error={error}
                      language={language}
                      onLanguageChange={setLanguage}
                    />
                  )}
                </AnimatePresence>
              </section>
            </SectionReveal>
          </main>

          {data && (
            <Suspense fallback={null}>
              <ChatPanel reportSummary={data.patientSummary} language={language} />
            </Suspense>
          )}

          <Footer />
          <DisclaimerBar />
        </div>
      </div>
    </MotionConfig>
  );
}

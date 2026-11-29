import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { ReportProvider } from './context/ReportContext';
import Layout from './components/Layout';
import ResultSkeletons from './components/ResultSkeletons';
import { auroraToastOptions } from './components/ui/toastConfig';

const HomePage = lazy(() => import('./pages/HomePage'));
const AnalyzePage = lazy(() => import('./pages/AnalyzePage'));
const ReportPage = lazy(() => import('./pages/ReportPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <ResultSkeletons />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReportProvider>
        <Toaster position="top-center" toastOptions={auroraToastOptions} />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/analyze" element={<AnalyzePage />} />
                <Route path="/report" element={<ReportPage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/learn" element={<LearnPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ReportProvider>
    </MotionConfig>
  );
}

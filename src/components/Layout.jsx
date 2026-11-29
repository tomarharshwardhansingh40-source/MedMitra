import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import AuroraBackground from './AuroraBackground';
import ScrollProgressBar from './ScrollProgressBar';
import CursorSpotlight from './CursorSpotlight';
import WelcomeOverlay from './WelcomeOverlay';
import Navbar from './Navbar';
import Breadcrumbs from './Breadcrumbs';
import Footer from './Footer';
import DisclaimerBar from './DisclaimerBar';
import MobileBottomNav from './MobileBottomNav';
import { useReport } from '../context/ReportContext';

const PAGE_TITLES = {
  '/': 'ReportSaathi — Understand your medical report in your language',
  '/analyze': 'Analyze Report — ReportSaathi',
  '/report': 'Your Report Summary — ReportSaathi',
  '/how-it-works': 'How It Works — ReportSaathi',
  '/features': 'Features — ReportSaathi',
  '/learn': 'Health Glossary — ReportSaathi',
  '/history': 'Session History — ReportSaathi',
  '/faq': 'Frequently Asked Questions — ReportSaathi',
  '/about': 'About & Privacy — ReportSaathi',
  '/contact': 'Contact — ReportSaathi',
};

export default function Layout() {
  const prefersReducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef(null);

  const {
    darkMode,
    largeText,
    highContrast,
    welcomeOpen,
    setWelcomeOpen,
    loadSample,
  } = useReport();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.0,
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

  // Scroll to top + update document title on route change
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || 'ReportSaathi';
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const handleWelcomeTrySample = () => {
    setWelcomeOpen(false);
    loadSample();
    navigate('/report');
  };

  const rootClassName = [
    darkMode ? 'dark' : '',
    largeText ? 'large-text' : '',
    highContrast ? 'high-contrast' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClassName}>
      <div className="app-shell relative flex min-h-screen flex-col pb-14 transition-colors duration-300 md:pb-0">
        <AuroraBackground />
        <ScrollProgressBar />
        <CursorSpotlight />

        <WelcomeOverlay
          open={welcomeOpen}
          onClose={() => setWelcomeOpen(false)}
          onTrySample={handleWelcomeTrySample}
        />

        <Navbar />

        <main className="relative z-20 flex-1">
          <Breadcrumbs />
          <Outlet />
        </main>

        <Footer />
        <DisclaimerBar />
        <MobileBottomNav />
      </div>
    </div>
  );
}

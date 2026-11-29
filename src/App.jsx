import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import DisclaimerBar from './components/DisclaimerBar';

export default function App() {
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

          {/* Upload section anchor for smooth scroll from Hero CTA */}
          <section
            id="upload-section"
            className="mx-auto max-w-4xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
          >
            <div className="rounded-2xl border border-teal-100 bg-white p-6 text-center shadow-card sm:p-10">
              <span className="inline-flex rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-teal-900">
                Ready for your report
              </span>
              <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                Upload a lab report or paste values
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                Report upload, sample report demo, and instant parameter breakdown appear here.
              </p>
            </div>
          </section>
        </main>

        <Footer />
        <DisclaimerBar />
      </div>
    </MotionConfig>
  );
}

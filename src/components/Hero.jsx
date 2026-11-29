import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe2, Lock, Stethoscope } from 'lucide-react';
import Button from './ui/Button';
import GradientText from './ui/GradientText';

const TRUST_ITEMS = [
  { label: '7 Indian languages', icon: Globe2 },
  { label: 'Never stored', icon: Lock },
  { label: 'Not a diagnosis', icon: Stethoscope },
];

export default function Hero({ onTrySample, onScrollToUpload }) {
  const prefersReducedMotion = useReducedMotion();

  const handleAnalyzeClick = () => {
    if (onScrollToUpload) {
      onScrollToUpload();
    } else {
      document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="relative px-4 py-14 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-5xl sm:leading-[1.14]">
            Understand your medical report in 30{' '}
            <GradientText>seconds.</GradientText>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Turn confusing lab numbers into calm, plain-language explanations in your language — plus
            questions to ask your doctor.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.06, ease: 'easeOut' }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button size="lg" onClick={handleAnalyzeClick}>
            <span>Analyze your report</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          {onTrySample && (
            <Button variant="secondary" size="lg" onClick={onTrySample}>
              Try sample report
            </Button>
          )}
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted)] sm:text-sm">
          {TRUST_ITEMS.map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

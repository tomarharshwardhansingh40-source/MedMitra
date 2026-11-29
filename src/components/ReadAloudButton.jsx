import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Volume2, VolumeX } from 'lucide-react';

export default function ReadAloudButton({ text, language = 'English' }) {
  const prefersReducedMotion = useReducedMotion();
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.error('Read-aloud is not supported in this browser.');
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'Hindi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.96;

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
        speaking
          ? 'bg-brand-teal text-white shadow-sm'
          : 'border border-teal-200 bg-brand-mint-soft text-brand-teal-dark hover:bg-brand-mint dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
      }`}
    >
      {speaking ? (
        <>
          {/* Animated sound-wave bars using scaleY transform only */}
          <span className="flex h-4 items-center gap-0.5" aria-hidden="true">
            {[0, 0.15, 0.3].map((delay, idx) => (
              <motion.span
                key={idx}
                animate={
                  prefersReducedMotion
                    ? { scaleY: 0.8 }
                    : { scaleY: [0.35, 1, 0.45, 0.9, 0.35] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.9, repeat: Infinity, delay, ease: 'easeInOut' }
                }
                className="h-3.5 w-0.5 origin-center rounded-full bg-white"
              />
            ))}
          </span>
          <span>Stop reading</span>
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        </>
      ) : (
        <>
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Read aloud</span>
        </>
      )}
    </button>
  );
}

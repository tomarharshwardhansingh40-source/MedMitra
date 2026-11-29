import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Volume2, VolumeX } from 'lucide-react';

const SPEECH_LANG_MAP = {
  English: 'en-IN',
  Hinglish: 'en-IN',
  Hindi: 'hi-IN',
  Marathi: 'mr-IN',
  Tamil: 'ta-IN',
  Bengali: 'bn-IN',
  Gujarati: 'gu-IN',
};

export default function ReadAloudButton({
  text,
  language = 'English',
  onWordBoundary,
  onEnd,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      onEnd?.();
    };
  }, [onEnd]);

  const handleToggle = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.error('Read-aloud is not supported in this browser.');
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      onEnd?.();
      return;
    }

    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[language] || 'en-IN';
    utterance.rate = 0.96;

    utterance.onboundary = (event) => {
      if (event.name === 'word' && typeof event.charIndex === 'number') {
        onWordBoundary?.(event.charIndex);
      }
    };
    utterance.onend = () => {
      setSpeaking(false);
      onEnd?.();
    };
    utterance.onerror = () => {
      setSpeaking(false);
      onEnd?.();
    };

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      className={`no-print inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
        speaking
          ? 'brand-gradient text-white shadow-sm'
          : 'border border-[var(--border)] bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100/70 dark:bg-white/5 dark:text-cyan-300 dark:hover:bg-white/10'
      }`}
    >
      {speaking ? (
        <>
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

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { MessageCircle, Mic, MicOff, Send, X } from 'lucide-react';
import { askReportQuestion } from '../lib/api';
import { useReport } from '../context/ReportContext';

const VOICE_LANG_MAP = {
  Hindi: 'hi-IN',
  English: 'en-IN',
  Hinglish: 'en-IN',
  Marathi: 'mr-IN',
  Tamil: 'ta-IN',
  Bengali: 'bn-IN',
  Gujarati: 'gu-IN',
};

export default function ChatPanel({ reportSummary, language = 'English' }) {
  const prefersReducedMotion = useReducedMotion();
  const { chatOpen, setChatOpen, pendingQuestion, clearPendingQuestion } = useReport();
  const open = chatOpen;
  const setOpen = setChatOpen;
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Have a follow-up question about your report? Ask me in simple words.',
    },
  ]);

  useEffect(() => {
    if (pendingQuestion) {
      setInput(pendingQuestion);
      clearPendingQuestion();
    }
  }, [pendingQuestion, clearPendingQuestion]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      recognitionRef.current?.stop?.();
    };
  }, [open]);

  const handleToggleVoice = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      toast.error('Voice input is not supported in this browser.');
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = VOICE_LANG_MAP[language] || 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setListening(false);
      toast.error('Could not hear voice input. Please try again.');
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setSending(true);

    try {
      const res = await askReportQuestion({
        question: trimmed,
        reportSummary,
        language,
      });
      const reply =
        res?.answer ||
        res?.reply ||
        res?.message ||
        'Please consult your doctor for personalized medical advice on this question.';
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          text: "Sorry, I couldn't connect to the Q&A assistant right now. Please try again in a moment or check with your doctor.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="no-print fixed bottom-12 right-4 z-50 sm:bottom-14 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            role="dialog"
            aria-label="ReportSaathi follow-up Q&A"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="mb-3 flex h-[25rem] w-[calc(100vw-2rem)] max-w-sm origin-bottom-right flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-soft transition-colors duration-300 dark:bg-[#0f102c]"
          >
            <div className="brand-gradient flex items-center justify-between px-4 py-3 text-white">
              <div>
                <p className="text-sm font-bold">Ask ReportSaathi</p>
                <p className="text-[11px] text-indigo-100">Language: {language}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1 text-indigo-50 transition-colors hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-xs sm:text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === 'user'
                        ? 'brand-gradient text-white'
                        : msg.isError
                          ? 'border border-amber-200 bg-status-attention-bg text-amber-900 dark:border-amber-800 dark:text-amber-200'
                          : 'bg-slate-100 text-[var(--text)] dark:bg-white/10'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {sending && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-3.5 py-3 dark:bg-white/10">
                    {[0, 0.15, 0.3].map((delay, idx) => (
                      <motion.span
                        key={idx}
                        animate={
                          prefersReducedMotion
                            ? { opacity: 0.7 }
                            : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.8, repeat: Infinity, delay, ease: 'easeInOut' }
                        }
                        className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-cyan-400"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {listening && (
              <div className="flex items-center justify-center gap-2 border-t border-[var(--border)] bg-indigo-50/70 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-cyan-300">
                <span className="flex h-3.5 items-center gap-0.5" aria-hidden="true">
                  {[0, 0.1, 0.2, 0.3].map((delay, idx) => (
                    <motion.span
                      key={idx}
                      animate={
                        prefersReducedMotion
                          ? { scaleY: 0.8 }
                          : { scaleY: [0.3, 1, 0.4, 0.9, 0.3] }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.75, repeat: Infinity, delay, ease: 'easeInOut' }
                      }
                      className="h-3 w-0.5 origin-center rounded-full bg-indigo-600 dark:bg-cyan-400"
                    />
                  ))}
                </span>
                <span>Listening ({VOICE_LANG_MAP[language] || 'en-IN'})...</span>
              </div>
            )}

            <form
              onSubmit={handleSend}
              className="flex items-center gap-1.5 border-t border-[var(--border)] p-2.5"
            >
              <button
                type="button"
                onClick={handleToggleVoice}
                aria-label={listening ? 'Stop voice input' : 'Start voice input'}
                aria-pressed={listening}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  listening
                    ? 'bg-status-critical text-white'
                    : 'bg-slate-100 text-[var(--muted)] hover:bg-indigo-50 hover:text-indigo-600 dark:bg-white/10'
                }`}
              >
                {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a test value..."
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-slate-50/70 px-3 py-2 text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus:border-indigo-500 focus:bg-[var(--surface)] focus:outline-none dark:bg-white/5 sm:text-sm"
              />

              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send question"
                className="brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition-all hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        aria-label={open ? 'Close Q&A chat' : 'Open Q&A chat'}
        className="brand-gradient flex h-12 w-12 items-center justify-center rounded-full text-white shadow-soft transition-all hover:brightness-110 dark:shadow-glow-cyan"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </motion.button>
    </div>
  );
}

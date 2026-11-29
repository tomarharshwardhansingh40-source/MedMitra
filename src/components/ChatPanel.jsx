import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';
import { askReportQuestion } from '../lib/api';

export default function ChatPanel({ reportSummary, language = 'English' }) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Have a follow-up question about your report? Ask me in simple words.',
    },
  ]);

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
    <div className="fixed bottom-12 right-4 z-50 sm:bottom-14 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="mb-3 flex h-[24rem] w-[calc(100vw-2rem)] max-w-sm origin-bottom-right flex-col overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-soft transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex items-center justify-between bg-brand-teal px-4 py-3 text-white">
              <div>
                <p className="text-sm font-semibold">Ask ReportSaathi</p>
                <p className="text-[11px] text-teal-100">Language: {language}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1 text-teal-50 transition-colors hover:bg-white/15"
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
                        ? 'bg-brand-teal text-white'
                        : msg.isError
                          ? 'border border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                          : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {sending && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-3.5 py-3 dark:bg-slate-700">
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
                        className="h-1.5 w-1.5 rounded-full bg-brand-teal dark:bg-teal-300"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-slate-100 p-2.5 dark:border-slate-700"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a test value..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-teal focus:bg-white focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-white transition-colors hover:bg-brand-teal-dark disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700"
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
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal text-white shadow-soft transition-colors hover:bg-brand-teal-dark focus:outline-none focus:ring-4 focus:ring-teal-500/30"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </motion.button>
    </div>
  );
}

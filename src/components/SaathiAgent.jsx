import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Mic,
  MicOff,
  PanelRightClose,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { askReportQuestion, streamSaathiAgent } from '../lib/api';
import { useReport } from '../context/ReportContext';

const SPEECH_LANG_MAP = {
  English: 'en-IN',
  Hinglish: 'en-IN',
  Hindi: 'hi-IN',
  Marathi: 'mr-IN',
  Tamil: 'ta-IN',
  Bengali: 'bn-IN',
  Gujarati: 'gu-IN',
};

const MAX_QUESTION_LEN = 500;

function renderInlineBold(text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function LightMarkdown({ content }) {
  const blocks = useMemo(() => {
    const lines = String(content || '').split(/\r?\n/);
    const grouped = [];
    let currentList = null;

    const flushList = () => {
      if (currentList) {
        grouped.push(currentList);
        currentList = null;
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }

      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      const olMatch = line.match(/^(\d+)[.)]\s+(.+)$/);

      if (ulMatch) {
        if (!currentList || currentList.type !== 'ul') {
          flushList();
          currentList = { type: 'ul', items: [] };
        }
        currentList.items.push(ulMatch[1]);
      } else if (olMatch) {
        if (!currentList || currentList.type !== 'ol') {
          flushList();
          currentList = { type: 'ol', items: [] };
        }
        currentList.items.push(olMatch[2]);
      } else {
        flushList();
        grouped.push({ type: 'p', text: line });
      }
    }

    flushList();
    return grouped;
  }, [content]);

  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.type === 'ul') {
          return (
            <ul key={idx} className="list-disc space-y-1 pl-4">
              {block.items.map((item, i) => (
                <li key={i}>{renderInlineBold(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={idx} className="list-decimal space-y-1 pl-4">
              {block.items.map((item, i) => (
                <li key={i}>{renderInlineBold(item)}</li>
              ))}
            </ol>
          );
        }
        return <p key={idx}>{renderInlineBold(block.text)}</p>;
      })}
    </div>
  );
}

function buildReportPayload(data) {
  if (!data) return null;
  const core = {
    isMedicalReport: data.isMedicalReport,
    reportType: data.reportType,
    overallStatus: data.overallStatus,
    patientSummary: data.patientSummary,
    parameters: data.parameters,
    urgentFlag: data.urgentFlag,
    questionsForDoctor: data.questionsForDoctor,
  };

  const hasInsights =
    data.healthScore !== undefined ||
    data.bodySystems?.length ||
    data.dietPlan ||
    data.followUpTests?.length ||
    data.lifestyleTips;

  if (!hasInsights) {
    return { core };
  }

  return {
    core,
    insights: {
      healthScore: data.healthScore,
      bodySystems: data.bodySystems,
      dietPlan: data.dietPlan,
      followUpTests: data.followUpTests,
      lifestyleTips: data.lifestyleTips,
    },
  };
}

function findMentionedParameters(text, parameters = []) {
  if (!text || !Array.isArray(parameters) || parameters.length === 0) return [];
  const lower = text.toLowerCase();
  const matched = [];
  const seen = new Set();

  // Sort longer names first so e.g. "HDL Cholesterol" checks before short substrings
  const sorted = [...parameters]
    .filter((p) => p?.name)
    .sort((a, b) => b.name.length - a.name.length);

  for (const param of sorted) {
    const name = param.name.trim();
    const key = name.toLowerCase();
    if (seen.has(key)) continue;

    // Escape regex chars cleanly
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (regex.test(lower)) {
      seen.add(key);
      matched.push(param);
      if (matched.length >= 6) break;
    }
  }
  return matched;
}

export default function SaathiAgent() {
  const prefersReducedMotion = useReducedMotion();
  const {
    data,
    language,
    chatOpen,
    setChatOpen,
    desktopChatOpen,
    setDesktopChatOpen,
    hasOpenedAgent,
    markAgentOpened,
    chatMessages,
    setChatMessages,
    focusParameter,
    pendingQuestion,
    clearPendingQuestion,
  } = useReport();

  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamError, setStreamError] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);
  const [listening, setListening] = useState(false);

  const listRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);
  const recognitionRef = useRef(null);
  const messagesRef = useRef(chatMessages);
  messagesRef.current = chatMessages;

  const parameters = data?.parameters || [];

  const suggestions = useMemo(() => {
    const abnormal = [...parameters]
      .filter((p) => p.status && p.status !== 'Normal')
      .sort((a, b) => {
        const rank = { Critical: 0, High: 1, Low: 1 };
        return (rank[a.status] ?? 2) - (rank[b.status] ?? 2);
      });

    if (abnormal.length > 0) {
      const top = abnormal[0];
      const statusWord = String(top.status || 'abnormal').toLowerCase();
      return [
        'Which results should I worry about first?',
        `Why is my ${top.name} ${statusWord}?`,
        'What should I ask my doctor?',
        'Suggest a simple Indian diet for these results',
      ];
    }

    return [
      'What do my results mean overall?',
      'How can I stay healthy?',
      'What should I ask my doctor?',
      'Which lifestyle habits support these levels?',
    ];
  }, [parameters]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.stop?.();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [chatMessages, isStreaming, streamError]);

  const handleStopGenerating = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
    setChatMessages((prev) =>
      prev.map((m) => (m.streaming ? { ...m, streaming: false } : m))
    );
  }, [setChatMessages]);

  const runAgentQuery = useCallback(
    async ({ questionText, baseMessages }) => {
      const trimmed = String(questionText || '').trim().slice(0, MAX_QUESTION_LEN);
      if (!trimmed || !data) return;

      abortRef.current?.abort();
      stopSpeech();

      const controller = new AbortController();
      abortRef.current = controller;

      const userMsgId = `u-${Date.now()}`;
      const assistantMsgId = `a-${Date.now() + 1}`;
      const reportPayload = buildReportPayload(data);

      // Last 6 turns (12 messages) excluding incomplete/empty messages
      const historyForApi = baseMessages
        .filter((m) => m.content && !m.streaming)
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content }));

      setStreamError(null);
      setIsStreaming(true);
      setChatMessages([
        ...baseMessages,
        { id: userMsgId, role: 'user', content: trimmed },
        { id: assistantMsgId, role: 'assistant', content: '', streaming: true },
      ]);

      try {
        const finalContent = await streamSaathiAgent({
          question: trimmed,
          history: historyForApi,
          report: reportPayload,
          language,
          signal: controller.signal,
          onChunk: (_chunk, fullText) => {
            setChatMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId ? { ...m, content: fullText } : m
              )
            );
          },
        });

        setChatMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content:
                    finalContent ||
                    m.content ||
                    'Sorry, I could not generate a response for that.',
                  streaming: false,
                }
              : m
          )
        );
      } catch (err) {
        if (err?.name === 'AbortError') {
          setChatMessages((prev) =>
            prev
              .map((m) =>
                m.id === assistantMsgId ? { ...m, streaming: false } : m
              )
              .filter((m) => !(m.id === assistantMsgId && !m.content))
          );
          return;
        }

        // Streaming failed -> retry once without streaming via POST /api/chat
        try {
          const fallback = await askReportQuestion({
            question: trimmed,
            history: historyForApi,
            report: reportPayload,
            reportSummary: data.patientSummary,
            language,
          });
          const answerText = fallback?.answer || '';
          if (!answerText) {
            throw new Error('Empty fallback response');
          }
          setChatMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? { ...m, content: answerText, streaming: false }
                : m
            )
          );
        } catch (fallbackErr) {
          setChatMessages((prev) =>
            prev.filter((m) => m.id !== assistantMsgId)
          );
          setStreamError({
            questionText: trimmed,
            baseMessages,
            message:
              fallbackErr?.message ||
              err?.message ||
              'Saathi could not answer right now. Please try again.',
          });
        }
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [data, language, setChatMessages, stopSpeech]
  );

  const handleSend = useCallback(
    (customText) => {
      const text = (typeof customText === 'string' ? customText : input).trim();
      if (!text || isStreaming) return;
      if (text.length > MAX_QUESTION_LEN) {
        toast.error(`Please keep questions within ${MAX_QUESTION_LEN} characters.`);
        return;
      }
      if (typeof customText !== 'string') {
        setInput('');
        if (textareaRef.current) textareaRef.current.style.height = 'auto';
      }
      markAgentOpened();
      runAgentQuery({
        questionText: text,
        baseMessages: messagesRef.current,
      });
    },
    [input, isStreaming, markAgentOpened, runAgentQuery]
  );

  useEffect(() => {
    if (pendingQuestion && data && !isStreaming) {
      const q = pendingQuestion;
      clearPendingQuestion();
      markAgentOpened();
      runAgentQuery({
        questionText: q,
        baseMessages: messagesRef.current,
      });
    }
  }, [pendingQuestion, data, isStreaming, clearPendingQuestion, markAgentOpened, runAgentQuery]);

  const handleRegenerate = useCallback(() => {
    if (isStreaming) return;
    const msgs = messagesRef.current;
    // Find the last user message
    const lastUserIndex = [...msgs].reverse().findIndex((m) => m.role === 'user');
    if (lastUserIndex === -1) return;
    const actualUserIdx = msgs.length - 1 - lastUserIndex;
    const lastUserQuestion = msgs[actualUserIdx].content;
    const baseWithoutLastTurn = msgs.slice(0, actualUserIdx);
    runAgentQuery({
      questionText: lastUserQuestion,
      baseMessages: baseWithoutLastTurn,
    });
  }, [isStreaming, runAgentQuery]);

  const handleClearChat = useCallback(() => {
    abortRef.current?.abort();
    stopSpeech();
    setIsStreaming(false);
    setStreamError(null);
    setChatMessages([]);
  }, [setChatMessages, stopSpeech]);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      toast.error('Unable to copy');
    }
  };

  const handleSpeakToggle = (id, text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.error('Read-aloud is not supported in this browser.');
      return;
    }
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = String(text || '').replace(/\*\*/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = SPEECH_LANG_MAP[language] || 'en-IN';
    utterance.rate = 0.96;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleMicToggle = () => {
    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec) {
      toast.error('Voice input is not supported in this browser.');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = SPEECH_LANG_MAP[language] || 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput((prev) => `${prev ? `${prev} ` : ''}${transcript}`.slice(0, MAX_QUESTION_LEN));
      }
    };
    recognition.onerror = () => {
      setListening(false);
      toast.error('Could not hear clearly. Please try typing or speaking again.');
    };
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e) => {
    const val = e.target.value.slice(0, MAX_QUESTION_LEN);
    setInput(val);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  };

  const lastAssistantId = useMemo(() => {
    for (let i = chatMessages.length - 1; i >= 0; i--) {
      if (chatMessages[i].role === 'assistant') return chatMessages[i].id;
    }
    return null;
  }, [chatMessages]);

  const openMobileSheet = () => {
    markAgentOpened();
    setChatOpen(true);
  };

  const openDesktopDock = () => {
    markAgentOpened();
    setDesktopChatOpen(true);
  };

  const renderPanelBody = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[var(--surface)] text-[var(--text)]">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              isStreaming
                ? 'animate-pulse bg-indigo-500'
                : 'bg-status-normal'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[var(--text)]">
              Saathi, your report assistant
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]">
            {language}
          </span>

          {chatMessages.length > 0 && (
            <button
              type="button"
              onClick={handleClearChat}
              title="Clear chat"
              aria-label="Clear chat"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-slate-100 hover:text-[var(--text)] dark:hover:bg-white/10"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => (isMobile ? setChatOpen(false) : setDesktopChatOpen(false))}
            title={isMobile ? 'Close Saathi' : 'Collapse panel'}
            aria-label={isMobile ? 'Close Saathi' : 'Collapse Saathi panel'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-slate-100 hover:text-[var(--text)] dark:hover:bg-white/10"
          >
            {isMobile ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelRightClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={listRef} className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
        {chatMessages.length === 0 ? (
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[var(--text)]">
                Hi! Ask me anything about this report.
              </p>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                I can explain test numbers in {language}, compare abnormal values, or suggest questions for your doctor.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSend(suggestion)}
                  className="min-h-[44px] rounded-xl border border-[var(--border)] bg-slate-50/70 px-3.5 py-2 text-left text-xs font-medium text-[var(--text)] transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 dark:bg-white/[0.03] dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          chatMessages.map((msg) => {
            const isUser = msg.role === 'user';
            const isFinishedAssistant = !isUser && !msg.streaming && msg.content;
            const mentionedParams = isFinishedAssistant
              ? findMentionedParameters(msg.content, parameters)
              : [];

            return (
              <motion.div
                key={msg.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                    isUser
                      ? 'rounded-br-md bg-indigo-600 text-sm leading-relaxed text-white dark:bg-indigo-500'
                      : 'rounded-bl-md border border-[var(--border)] bg-slate-50/70 text-[var(--text)] dark:bg-white/[0.04]'
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : msg.streaming && !msg.content ? (
                    <div
                      className="flex items-center gap-1 py-1"
                      aria-label="Saathi is typing"
                    >
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)]" />
                    </div>
                  ) : (
                    <LightMarkdown content={msg.content} />
                  )}
                </div>

                {/* Clickable parameter chips detected in finished assistant answer */}
                {mentionedParams.length > 0 && (
                  <div className="mt-1.5 flex max-w-[92%] flex-wrap gap-1.5">
                    {mentionedParams.map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => focusParameter(p.name)}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-indigo-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 dark:text-cyan-300 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            p.status === 'Critical'
                              ? 'bg-status-critical'
                              : p.status === 'High' || p.status === 'Low'
                                ? 'bg-status-attention'
                                : 'bg-status-normal'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{p.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Per-answer actions: Copy, Read aloud, Regenerate */}
                {isFinishedAssistant && (
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-[var(--muted)]">
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 transition-colors hover:bg-slate-100 hover:text-[var(--text)] dark:hover:bg-white/10"
                    >
                      {copiedId === msg.id ? (
                        <Check className="h-3 w-3 text-status-normal" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSpeakToggle(msg.id, msg.content)}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 transition-colors hover:bg-slate-100 hover:text-[var(--text)] dark:hover:bg-white/10"
                    >
                      {speakingId === msg.id ? (
                        <VolumeX className="h-3 w-3 text-indigo-500" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{speakingId === msg.id ? 'Stop' : 'Listen'}</span>
                    </button>

                    {msg.id === lastAssistantId && !isStreaming && (
                      <button
                        type="button"
                        onClick={handleRegenerate}
                        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 transition-colors hover:bg-slate-100 hover:text-[var(--text)] dark:hover:bg-white/10"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>Regenerate</span>
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })
        )}

        {/* Inline error with Retry */}
        {streamError && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50/70 px-3 py-2.5 text-xs text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{streamError.message}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                runAgentQuery({
                  questionText: streamError.questionText,
                  baseMessages: streamError.baseMessages,
                })
              }
              className="shrink-0 rounded-lg border border-red-300 bg-white/80 px-2.5 py-1 font-semibold text-red-700 hover:bg-white dark:border-red-400/40 dark:bg-white/10 dark:text-red-200"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Composer + Footer */}
      <div className="shrink-0 border-t border-[var(--border)] px-3.5 pb-3 pt-2.5">
        {isStreaming && (
          <div className="mb-2 flex justify-center">
            <button
              type="button"
              onClick={handleStopGenerating}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)] transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Stop generating</span>
            </button>
          </div>
        )}

        <div className="flex items-end gap-1.5 rounded-2xl border border-[var(--border)] bg-slate-50/60 p-1 focus-within:border-indigo-400 dark:bg-white/[0.03]">
          <button
            type="button"
            onClick={handleMicToggle}
            aria-label={listening ? 'Stop voice input' : 'Speak your question'}
            title={listening ? 'Listening...' : 'Voice input'}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
              listening
                ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                : 'text-[var(--muted)] hover:bg-slate-200/60 hover:text-[var(--text)] dark:hover:bg-white/10'
            }`}
          >
            {listening ? (
              <MicOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Mic className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask about a test or diet..."
            aria-label="Ask Saathi a question"
            className="max-h-28 min-h-[44px] flex-1 resize-none bg-transparent py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />

          <button
            type="button"
            onClick={() => handleSend()}
            disabled={isStreaming || !input.trim()}
            aria-label="Send question"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-opacity hover:bg-indigo-700 disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[11px] text-[var(--muted)]">
          <span>Educational information, not medical advice.</span>
          <span
            className={`tabular-nums ${
              input.length >= 460 ? 'font-semibold text-amber-600 dark:text-amber-400' : ''
            }`}
          >
            {input.length}/{MAX_QUESTION_LEN}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop docked panel */}
      <AnimatePresence initial={false}>
        {desktopChatOpen && (
          <motion.aside
            key="saathi-desktop-dock"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
            transition={{ duration: 0.22 }}
            aria-label="Saathi report assistant"
            className="no-print hidden lg:sticky lg:top-[73px] lg:block lg:h-[calc(100vh-88px)] lg:w-[380px] lg:shrink-0 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-[var(--border)] lg:bg-[var(--surface)]"
          >
            {renderPanelBody(false)}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop collapsed floating button */}
      {!desktopChatOpen && (
        <div className="no-print fixed bottom-6 right-6 z-40 hidden lg:block">
          <button
            type="button"
            onClick={openDesktopDock}
            className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-indigo-700 dark:bg-indigo-500"
          >
            {!hasOpenedAgent && !prefersReducedMotion && (
              <span
                className="absolute inset-0 -z-10 animate-ping rounded-full bg-indigo-500/35"
                aria-hidden="true"
              />
            )}
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Ask Saathi</span>
          </button>
        </div>
      )}

      {/* Mobile floating button */}
      {!chatOpen && (
        <div className="no-print fixed bottom-20 right-4 z-40 lg:hidden">
          <button
            type="button"
            onClick={openMobileSheet}
            aria-label="Ask Saathi"
            className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform active:scale-95 dark:bg-indigo-500"
          >
            {!hasOpenedAgent && !prefersReducedMotion && (
              <span
                className="absolute inset-0 -z-10 animate-ping rounded-full bg-indigo-500/35"
                aria-hidden="true"
              />
            )}
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask Saathi</span>
          </button>
        </div>
      )}

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {chatOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setChatOpen(false)}
              className="fixed inset-0 bg-slate-950/40"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Saathi report assistant"
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              drag={prefersReducedMotion ? false : 'y'}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.45 }}
              onDragEnd={(_e, info) => {
                if (info.offset.y > 100 || info.velocity.y > 500) {
                  setChatOpen(false);
                }
              }}
              className="fixed inset-x-0 bottom-0 flex h-[85vh] flex-col overflow-hidden rounded-t-3xl border-t border-[var(--border)] bg-[var(--surface)]"
            >
              {/* Drag handle */}
              <div className="flex shrink-0 justify-center py-2">
                <span className="h-1.5 w-10 rounded-full bg-slate-300 dark:bg-white/20" />
              </div>

              <div className="min-h-0 flex-1">{renderPanelBody(true)}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

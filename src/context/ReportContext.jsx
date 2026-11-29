import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { analyzeReport, fetchInsights, warmServer } from '../lib/api';
import { mockAnalysis } from '../lib/mock';

const ReportContext = createContext(null);

export function ReportProvider({ children }) {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]); // session-only memory, cleared on tab close
  const [activeFile, setActiveFile] = useState(null);
  const [language, setLanguage] = useState('English');

  const [loading, setLoading] = useState(false);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [stage, setStage] = useState(null);
  const [error, setError] = useState(null);
  const [isMock, setIsMock] = useState(false);

  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [desktopChatOpen, setDesktopChatOpen] = useState(true);
  const [hasOpenedAgent, setHasOpenedAgent] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [focusedParam, setFocusedParam] = useState(null);
  const [pendingQuestion, setPendingQuestion] = useState(null);
  const focusTimerRef = useRef(null);
  const [darkMode, setDarkMode] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [manualThemeOverride, setManualThemeOverride] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  const lastPayloadRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    warmServer();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!manualThemeOverride) setDarkMode(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [manualThemeOverride]);

  const toggleDarkMode = useCallback(() => {
    setManualThemeOverride(true);
    setDarkMode((prev) => !prev);
  }, []);

  const analyze = useCallback(
    async ({ file, fileBase64, mimeType, language: lang, age, gender }) => {
      const targetLang = lang || language;
      if (lang) setLanguage(lang);
      if (file) setActiveFile(file);

      const payload = {
        fileBase64,
        mimeType,
        language: targetLang,
        age: age ? Number(age) : undefined,
        gender: gender || undefined,
      };
      lastPayloadRef.current = { ...payload, file };

      const currentReqId = ++requestIdRef.current;
      setLoading(true);
      setInsightsLoading(false);
      setStage('uploading');
      setError(null);

      const explainTimer = setTimeout(() => {
        if (requestIdRef.current === currentReqId) {
          setStage((prev) => (prev ? 'explaining' : prev));
        }
      }, 1400);

      try {
        const result = await analyzeReport(payload, {
          onUploadProgress: (progressEvent) => {
            if (requestIdRef.current !== currentReqId) return;
            if (progressEvent.total && progressEvent.loaded >= progressEvent.total) {
              setStage('reading');
            }
          },
        });

        clearTimeout(explainTimer);
        if (requestIdRef.current !== currentReqId) return null;

        const entryId = `rep-${Date.now()}`;
        const initialAnalysis = result.data;

        setData(initialAnalysis);
        setIsMock(Boolean(result.isMock));
        setLoading(false);
        setStage(null);
        setChatMessages([]);
        setFocusedParam(null);

        setHistory((prev) => [
          {
            id: entryId,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            fileName: file?.name || 'Uploaded Report',
            language: targetLang,
            isMock: Boolean(result.isMock),
            data: initialAnalysis,
          },
          ...prev,
        ]);

        toast.success(result.isMock ? 'Demo core results ready!' : 'Core report explained!');

        setInsightsLoading(true);
        fetchInsights({
          coreAnalysis: initialAnalysis,
          language: targetLang,
          isMock: result.isMock,
        })
          .then((insights) => {
            if (requestIdRef.current !== currentReqId || !insights) return;
            const merged = { ...initialAnalysis, ...insights };
            setData((prev) => (prev ? { ...prev, ...insights } : prev));
            setHistory((prev) =>
              prev.map((item) =>
                item.id === entryId ? { ...item, data: merged } : item
              )
            );
          })
          .finally(() => {
            if (requestIdRef.current === currentReqId) {
              setInsightsLoading(false);
            }
          });

        return initialAnalysis;
      } catch (err) {
        clearTimeout(explainTimer);
        if (requestIdRef.current !== currentReqId) return null;

        const message =
          err?.status === 422 || err?.response?.status === 422
            ? "This doesn't look like a medical report."
            : err?.message || 'Unable to analyze this report right now.';

        setError(message);
        setLoading(false);
        setStage(null);
        toast.error(message);
        return null;
      }
    },
    [language]
  );

  const retry = useCallback(() => {
    if (!lastPayloadRef.current) return null;
    return analyze(lastPayloadRef.current);
  }, [analyze]);

  const loadSample = useCallback(() => {
    requestIdRef.current += 1;
    setError(null);
    setLoading(false);
    setInsightsLoading(false);
    setStage(null);
    setActiveFile(null);
    setData(mockAnalysis);
    setIsMock(true);
    setChatMessages([]);
    setFocusedParam(null);

    setHistory((prev) => [
      {
        id: `sample-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        fileName: 'Sample CBC, Sugar & Lipid Report',
        language,
        isMock: true,
        data: mockAnalysis,
      },
      ...prev,
    ]);

    toast.success('Sample report loaded!');
    return mockAnalysis;
  }, [language]);

  const selectHistoryItem = useCallback((item) => {
    if (!item?.data) return;
    setData(item.data);
    setIsMock(Boolean(item.isMock));
    if (item.language) setLanguage(item.language);
    setChatMessages([]);
    setFocusedParam(null);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    toast.success('Session history cleared');
  }, []);

  const reset = useCallback(() => {
    requestIdRef.current += 1;
    setData(null);
    setError(null);
    setLoading(false);
    setInsightsLoading(false);
    setStage(null);
    setActiveFile(null);
    setIsMock(false);
    setChatMessages([]);
    setFocusedParam(null);
    setPendingQuestion(null);
  }, []);

  const markAgentOpened = useCallback(() => {
    setHasOpenedAgent(true);
  }, []);

  const focusParameter = useCallback((paramName) => {
    if (!paramName) return;
    if (focusTimerRef.current) clearTimeout(focusTimerRef.current);
    setFocusedParam({ name: paramName, ts: Date.now() });
    focusTimerRef.current = setTimeout(() => {
      setFocusedParam(null);
    }, 2400);
  }, []);

  const askAboutParameter = useCallback((param) => {
    if (!param?.name) return;
    const valStr = [param.value, param.unit].filter(Boolean).join(' ').trim();
    const prompt = valStr
      ? `Explain my ${param.name} result of ${valStr} in simple words`
      : `Explain my ${param.name} result in simple words`;
    setPendingQuestion(prompt);
    setDesktopChatOpen(true);
    setChatOpen(true);
    setHasOpenedAgent(true);
  }, []);

  const clearPendingQuestion = useCallback(() => {
    setPendingQuestion(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const previousAnalysis = history.length > 1 ? history[1].data : null;

  return (
    <ReportContext.Provider
      value={{
        data,
        history,
        previousAnalysis,
        activeFile,
        language,
        setLanguage,
        loading,
        insightsLoading,
        stage,
        error,
        clearError,
        isMock,
        welcomeOpen,
        setWelcomeOpen,
        chatOpen,
        setChatOpen,
        desktopChatOpen,
        setDesktopChatOpen,
        hasOpenedAgent,
        markAgentOpened,
        chatMessages,
        setChatMessages,
        focusedParam,
        focusParameter,
        pendingQuestion,
        askAboutParameter,
        clearPendingQuestion,
        darkMode,
        toggleDarkMode,
        largeText,
        toggleLargeText: () => setLargeText((p) => !p),
        highContrast,
        toggleHighContrast: () => setHighContrast((p) => !p),
        analyze,
        retry,
        loadSample,
        selectHistoryItem,
        clearHistory,
        reset,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
}

export function useReport() {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error('useReport must be used within ReportProvider');
  return ctx;
}

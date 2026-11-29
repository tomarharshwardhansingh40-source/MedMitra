import { useCallback, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { analyzeReport, fetchInsights } from '../lib/api';
import { mockAnalysis } from '../lib/mock';

export function useAnalyze() {
  const [loading, setLoading] = useState(false);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [stage, setStage] = useState(null); // 'uploading' | 'reading' | 'explaining' | null
  const [error, setError] = useState(null);
  const [isTimeout, setIsTimeout] = useState(false);
  const [data, setData] = useState(null);
  const [isMock, setIsMock] = useState(false);

  const lastPayloadRef = useRef(null);
  const requestIdRef = useRef(0);

  const analyze = useCallback(async ({ fileBase64, mimeType, language, age, gender }) => {
    const payload = {
      fileBase64,
      mimeType,
      language,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
    };
    lastPayloadRef.current = payload;

    const currentReqId = ++requestIdRef.current;
    setLoading(true);
    setInsightsLoading(false);
    setStage('uploading');
    setError(null);
    setIsTimeout(false);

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

      // Show core results immediately
      setData(result.data);
      setIsMock(Boolean(result.isMock));
      setLoading(false);
      setStage(null);

      if (result.isMock) {
        toast.success('Demo core results ready!');
      } else {
        toast.success('Core report explained!');
      }

      // Fetch Stage 2 insights in background
      setInsightsLoading(true);
      fetchInsights({
        coreAnalysis: result.data,
        language,
        isMock: result.isMock,
      })
        .then((insights) => {
          if (requestIdRef.current !== currentReqId || !insights) return;
          setData((prev) => (prev ? { ...prev, ...insights } : prev));
        })
        .finally(() => {
          if (requestIdRef.current === currentReqId) {
            setInsightsLoading(false);
          }
        });

      return result.data;
    } catch (err) {
      clearTimeout(explainTimer);
      if (requestIdRef.current !== currentReqId) return null;

      const timedOut = Boolean(err?.isTimeout);
      const message =
        err?.status === 422 || err?.response?.status === 422
          ? "This doesn't look like a medical report."
          : err?.message || 'Unable to analyze this report right now.';

      setIsTimeout(timedOut);
      setError(message);
      setLoading(false);
      setStage(null);
      toast.error(message);
      return null;
    }
  }, []);

  const retry = useCallback(() => {
    if (!lastPayloadRef.current) return null;
    return analyze(lastPayloadRef.current);
  }, [analyze]);

  const loadSample = useCallback(() => {
    requestIdRef.current += 1;
    setError(null);
    setIsTimeout(false);
    setLoading(false);
    setInsightsLoading(false);
    setStage(null);
    setData(mockAnalysis);
    setIsMock(true);
    toast.success('Sample report loaded!');
  }, []);

  const reset = useCallback(() => {
    requestIdRef.current += 1;
    setData(null);
    setError(null);
    setIsTimeout(false);
    setLoading(false);
    setInsightsLoading(false);
    setStage(null);
    setIsMock(false);
  }, []);

  return {
    analyze,
    retry,
    loadSample,
    reset,
    loading,
    insightsLoading,
    stage,
    error,
    isTimeout,
    data,
    isMock,
  };
}

export default useAnalyze;

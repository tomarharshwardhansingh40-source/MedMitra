import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { analyzeReport } from '../lib/api';
import { mockAnalysis } from '../lib/mock';

export function useAnalyze() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [isMock, setIsMock] = useState(false);

  const analyze = useCallback(async ({ fileBase64, mimeType, language, age, gender }) => {
    setLoading(true);
    setError(null);

    try {
      const result = await analyzeReport({
        fileBase64,
        mimeType,
        language,
        age: age ? Number(age) : undefined,
        gender: gender || undefined,
      });

      setData(result.data);
      setIsMock(Boolean(result.isMock));

      if (result.isMock) {
        toast.success('Demo analysis ready!');
      } else {
        toast.success('Report explained!');
      }

      return result.data;
    } catch (err) {
      const message =
        err?.status === 422 || err?.response?.status === 422
          ? "This doesn't look like a medical report."
          : err?.message || 'Unable to analyze this report right now.';

      setError(message);
      toast.error(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSample = useCallback(() => {
    setError(null);
    setData(mockAnalysis);
    setIsMock(true);
    toast.success('Sample report loaded!');
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setIsMock(false);
  }, []);

  return {
    analyze,
    loadSample,
    reset,
    loading,
    error,
    data,
    isMock,
  };
}

export default useAnalyze;

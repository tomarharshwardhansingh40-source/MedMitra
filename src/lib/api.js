import axios from 'axios';
import { mockAnalysis } from './mock';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
});

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getMockCore() {
  const {
    healthScore: _hs,
    bodySystems: _bs,
    dietPlan: _dp,
    followUpTests: _fu,
    glossary: _gl,
    lifestyleTips: _lt,
    ...core
  } = mockAnalysis;
  return core;
}

export function getMockInsights() {
  return {
    healthScore: mockAnalysis.healthScore,
    bodySystems: mockAnalysis.bodySystems,
    dietPlan: mockAnalysis.dietPlan,
    followUpTests: mockAnalysis.followUpTests,
    glossary: mockAnalysis.glossary,
    lifestyleTips: mockAnalysis.lifestyleTips,
  };
}

export function warmServer() {
  if (USE_MOCK || !API_BASE_URL) return;
  apiClient.get('/api/health', { timeout: 10000 }).catch(() => {
    // Silent best-effort warmup
  });
}

function parseNumeric(val) {
  if (typeof val === 'number') return val;
  const match = String(val ?? '')
    .replace(/,/g, '')
    .match(/-?\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : NaN;
}

function buildLocalComparison(oldAnalysis, newAnalysis) {
  const oldParams = oldAnalysis?.parameters || [];
  const newParams = newAnalysis?.parameters || [];
  const oldByName = new Map(oldParams.map((p) => [p.name?.toLowerCase(), p]));

  const changes = newParams.map((np) => {
    const op = oldByName.get(np.name?.toLowerCase());
    if (!op) {
      return {
        name: np.name,
        oldValue: '—',
        newValue: `${np.value} ${np.unit || ''}`.trim(),
        unit: np.unit || '',
        direction: 'same',
        verdict: np.status === 'Normal' ? 'Improved' : 'Unchanged',
      };
    }

    const oldNum = parseNumeric(op.value);
    const newNum = parseNumeric(np.value);
    const direction =
      Number.isNaN(oldNum) || Number.isNaN(newNum) || Math.abs(newNum - oldNum) < 0.001
        ? 'same'
        : newNum > oldNum
          ? 'up'
          : 'down';

    let verdict = 'Unchanged';
    if (op.status !== 'Normal' && np.status === 'Normal') {
      verdict = 'Improved';
    } else if (op.status === 'Normal' && np.status !== 'Normal') {
      verdict = 'Worsened';
    } else if (np.status === 'High' || np.status === 'Critical') {
      if (direction === 'down') verdict = 'Improved';
      else if (direction === 'up') verdict = 'Worsened';
    } else if (np.status === 'Low') {
      if (direction === 'up') verdict = 'Improved';
      else if (direction === 'down') verdict = 'Worsened';
    }

    return {
      name: np.name,
      oldValue: String(op.value),
      newValue: String(np.value),
      unit: np.unit || op.unit || '',
      direction,
      verdict,
    };
  });

  const improvedCount = changes.filter((c) => c.verdict === 'Improved').length;
  const worsenedCount = changes.filter((c) => c.verdict === 'Worsened').length;

  return {
    overallTrend:
      improvedCount > worsenedCount
        ? 'Improved'
        : worsenedCount > improvedCount
          ? 'Worsened'
          : 'Similar',
    summary: `Compared ${changes.length} tests: ${improvedCount} improved, ${worsenedCount} worsened, and ${changes.length - improvedCount - worsenedCount
      } stayed stable.`,
    changes,
    isMock: true,
  };
}

export async function analyzeReport(payload, { onUploadProgress } = {}) {
  if (USE_MOCK || !API_BASE_URL) {
    await delay(900);
    return { data: getMockCore(), isMock: true };
  }

  try {
    const response = await apiClient.post('/api/analyze', payload, {
      timeout: 45000,
      onUploadProgress,
    });
    return { data: response.data, isMock: false };
  } catch (error) {
    if (error?.response?.status === 422) {
      const validationError = new Error("This doesn't look like a medical report.");
      validationError.status = 422;
      throw validationError;
    }

    if (error?.code === 'ECONNABORTED' || /timeout/i.test(error?.message || '')) {
      const timeoutError = new Error(
        'Analysis timed out after 45 seconds. Please try again.'
      );
      timeoutError.isTimeout = true;
      throw timeoutError;
    }

    console.warn('API request failed, falling back to mock analysis:', error?.message);
    await delay(700);
    return { data: getMockCore(), isMock: true };
  }
}

export async function fetchInsights({ coreAnalysis, language, isMock }) {
  if (isMock || USE_MOCK || !API_BASE_URL) {
    await delay(650);
    return getMockInsights();
  }

  try {
    const response = await apiClient.post(
      '/api/insights',
      { coreAnalysis, language },
      { timeout: 45000 }
    );
    return response.data;
  } catch (error) {
    console.warn('Insights API failed, continuing with core results:', error?.message);
    return null;
  }
}

export async function streamSaathiAgent({
  question,
  history = [],
  report,
  language = 'English',
  signal,
  onChunk,
}) {
  if (USE_MOCK || !API_BASE_URL) {
    const firstAbn = report?.core?.parameters?.find(
      (p) => p.status && p.status !== 'Normal'
    );
    const mockReply = firstAbn
      ? `Based on your report, **${firstAbn.name}** is **${firstAbn.status}** (${firstAbn.value} ${firstAbn.unit || ''}).\n\n- ${firstAbn.whatItMeansForYou || firstAbn.meaning || 'Discuss this value with your doctor for context.'}\n- Ask your doctor if any follow-up test is needed.\n\n*Educational information, not medical advice.*`
      : 'Your reviewed values are mostly within range. Maintain regular hydration, balanced home-cooked meals, and routine checkups.';
    const words = mockReply.split(/(\s+)/);
    let fullText = '';
    for (const part of words) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      fullText += part;
      onChunk?.(part, fullText);
      await new Promise((r) => setTimeout(r, 18));
    }
    return fullText;
  }

  const response = await fetch(`${API_BASE_URL}/api/agent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      history: history.slice(-12),
      report,
      language,
    }),
    signal,
  });

  if (!response.ok) {
    let errMsg = 'Could not reach Saathi right now.';
    try {
      const payload = await response.json();
      if (payload?.error) errMsg = payload.error;
    } catch {
      // ignore non-JSON error
    }
    throw new Error(errMsg);
  }

  if (!response.body || typeof response.body.getReader !== 'function') {
    const text = await response.text();
    if (text) onChunk?.(text, text);
    return text;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let accumulated = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    if (chunk) {
      accumulated += chunk;
      onChunk?.(chunk, accumulated);
    }
  }

  const tail = decoder.decode();
  if (tail) {
    accumulated += tail;
    onChunk?.(tail, accumulated);
  }

  return accumulated;
}

export async function askReportQuestion({
  question,
  history = [],
  report,
  reportSummary,
  language,
}) {
  if (!API_BASE_URL) {
    throw new Error('Chat service is unavailable without a backend URL.');
  }

  const response = await apiClient.post('/api/chat', {
    question,
    history: history.slice(-12),
    report,
    reportSummary,
    language,
  });

  return response.data;
}

export async function compareReports({ oldAnalysis, newAnalysis, language }) {
  if (USE_MOCK || !API_BASE_URL) {
    await delay(650);
    return buildLocalComparison(oldAnalysis, newAnalysis);
  }

  try {
    const response = await apiClient.post('/api/compare', {
      oldAnalysis,
      newAnalysis,
      language,
    });
    return response.data;
  } catch (error) {
    console.warn('Compare API unavailable, using local diff fallback:', error?.message);
    return buildLocalComparison(oldAnalysis, newAnalysis);
  }
}

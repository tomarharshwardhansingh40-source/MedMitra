import axios from 'axios';
import { mockAnalysis } from './mock';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
        direction: 'same',
        outcome: np.status === 'Normal' ? 'improved' : 'unchanged',
        note: 'New test in current report',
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

    let outcome = 'unchanged';
    if (op.status !== 'Normal' && np.status === 'Normal') {
      outcome = 'improved';
    } else if (op.status === 'Normal' && np.status !== 'Normal') {
      outcome = 'worsened';
    } else if (np.status === 'High' || np.status === 'Critical') {
      if (direction === 'down') outcome = 'improved';
      else if (direction === 'up') outcome = 'worsened';
    } else if (np.status === 'Low') {
      if (direction === 'up') outcome = 'improved';
      else if (direction === 'down') outcome = 'worsened';
    }

    return {
      name: np.name,
      oldValue: `${op.value} ${op.unit || ''}`.trim(),
      newValue: `${np.value} ${np.unit || ''}`.trim(),
      direction,
      outcome,
      note: `${op.status} → ${np.status}`,
    };
  });

  const improvedCount = changes.filter((c) => c.outcome === 'improved').length;
  const worsenedCount = changes.filter((c) => c.outcome === 'worsened').length;

  return {
    trendSummary: `Compared ${changes.length} tests: ${improvedCount} improved, ${worsenedCount} worsened, and ${
      changes.length - improvedCount - worsenedCount
    } stayed stable.`,
    changes,
    isMock: true,
  };
}

export async function analyzeReport(payload) {
  if (USE_MOCK || !API_BASE_URL) {
    await delay(2400);
    return { data: mockAnalysis, isMock: true };
  }

  try {
    const response = await apiClient.post('/api/analyze', payload);
    return { data: response.data, isMock: false };
  } catch (error) {
    if (error?.response?.status === 422) {
      const validationError = new Error("This doesn't look like a medical report.");
      validationError.status = 422;
      throw validationError;
    }

    console.warn('API request failed, falling back to mock analysis:', error?.message);
    await delay(1800);
    return { data: mockAnalysis, isMock: true };
  }
}

export async function askReportQuestion({ question, reportSummary, language }) {
  if (!API_BASE_URL) {
    throw new Error('Chat service is unavailable without a backend URL.');
  }

  const response = await apiClient.post('/api/chat', {
    question,
    reportSummary,
    language,
  });

  return response.data;
}

export async function compareReports({ oldAnalysis, newAnalysis, language }) {
  if (USE_MOCK || !API_BASE_URL) {
    await delay(800);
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

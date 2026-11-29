import axios from 'axios';
import { mockAnalysis } from './mock';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

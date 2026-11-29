import axios from 'axios';
import { mockAnalysis } from './mock';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export async function analyzeReport(payload) {
  if (USE_MOCK || !API_BASE_URL) {
    return { data: mockAnalysis, isMock: true };
  }

  try {
    const response = await apiClient.post('/api/analyze', payload);
    return { data: response.data, isMock: false };
  } catch (error) {
    console.warn('API request failed, falling back to mock analysis:', error?.message);
    return { data: mockAnalysis, isMock: true };
  }
}

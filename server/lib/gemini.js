import { GoogleGenAI, Type } from '@google/genai';

export const SYSTEM_INSTRUCTION =
  "You explain medical reports to non-medical patients. Extract every value exactly as printed; never invent values. Compare each to the printed reference range (if absent, use standard adult ranges and say so). Write in the requested language using simple words, no jargon. NEVER diagnose, NEVER name medicines or dosages, NEVER say someone is definitely ill; use 'may indicate' and 'worth discussing with your doctor'. Set urgentFlag.isUrgent=true for critical values. If the file is not a medical report, set isMedicalReport=false. Always include a disclaimer that this is educational information, not medical advice.";

export const REPORT_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isMedicalReport: { type: Type.BOOLEAN },
    reportType: { type: Type.STRING },
    patientSummary: { type: Type.STRING },
    overallStatus: {
      type: Type.STRING,
      enum: ['Mostly Normal', 'Needs Attention', 'Consult Doctor Soon'],
    },
    parameters: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          value: { type: Type.STRING },
          unit: { type: Type.STRING },
          referenceRange: { type: Type.STRING },
          status: {
            type: Type.STRING,
            enum: ['Normal', 'Low', 'High', 'Critical'],
          },
          meaning: { type: Type.STRING },
          whatItMeansForYou: { type: Type.STRING },
        },
        required: [
          'name',
          'value',
          'unit',
          'referenceRange',
          'status',
          'meaning',
          'whatItMeansForYou',
        ],
      },
    },
    attentionPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    questionsForDoctor: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    lifestyleTips: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: {
            type: Type.STRING,
            enum: ['Diet', 'Exercise', 'Sleep', 'Habits'],
          },
          tip: { type: Type.STRING },
        },
        required: ['category', 'tip'],
      },
    },
    urgentFlag: {
      type: Type.OBJECT,
      properties: {
        isUrgent: { type: Type.BOOLEAN },
        reason: { type: Type.STRING },
      },
      required: ['isUrgent', 'reason'],
    },
    disclaimer: { type: Type.STRING },
  },
  required: [
    'isMedicalReport',
    'reportType',
    'patientSummary',
    'overallStatus',
    'parameters',
    'attentionPoints',
    'questionsForDoctor',
    'lifestyleTips',
    'urgentFlag',
    'disclaimer',
  ],
};

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('AI service is not configured.');
    err.status = 502;
    throw err;
  }
  return new GoogleGenAI({ apiKey });
}

export function getGeminiModel() {
  return process.env.GEMINI_MODEL || 'gemini-2.5-flash';
}

export function parseJsonDefensively(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    throw new Error('Empty response from AI');
  }
  const stripped = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(stripped);
}

export function mapGeminiError(err) {
  const status = err?.status || err?.statusCode || err?.response?.status;
  const msg = String(err?.message || '');

  if (status === 429 || /429|quota|rate\s*limit|resource_exhausted/i.test(msg)) {
    return {
      status: 429,
      message: 'AI service is busy right now. Please try again in a minute.',
    };
  }

  return {
    status: 502,
    message: 'Could not analyze the report right now. Please try again.',
  };
}

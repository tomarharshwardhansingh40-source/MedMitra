import { GoogleGenAI, Type } from '@google/genai';

export const ALLOWED_LANGUAGES = new Set([
  'English',
  'Hindi',
  'Hinglish',
  'Marathi',
  'Tamil',
  'Bengali',
  'Gujarati',
]);

export const CORE_SYSTEM_INSTRUCTION =
  "You explain medical reports to non-medical patients. Extract every value exactly as printed; never invent values. Compare each to the printed reference range (if absent, use standard adult ranges and say so). For each parameter also output plain numbers without commas: valueNum (number or null), refLow (number or null), refHigh (number or null), and category ('Blood Count', 'Lipids', 'Sugar', 'Liver', 'Kidney', 'Thyroid', 'Vitamins', or 'Other'). For one-sided ranges like '<200' set refLow=null and refHigh=200; for '>40' set refLow=40 and refHigh=null. Write in the requested language using simple words, no jargon. Keep patientSummary to max 3 short sentences. Keep each parameter meaning to max 10 words. Put whatItMeansForYou ONLY for abnormal values (max 20 words); use empty string '' for Normal values. NEVER diagnose, NEVER name medicines or dosages, NEVER say someone is definitely ill; use 'may indicate' and 'worth discussing with your doctor'. Set urgentFlag.isUrgent=true for critical values. Return exactly 5 short one-line questionsForDoctor. If the file is not a medical report, set isMedicalReport=false. Always include a short disclaimer.";

export const CORE_REPORT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isMedicalReport: { type: Type.BOOLEAN },
    reportType: { type: Type.STRING },
    overallStatus: {
      type: Type.STRING,
      enum: ['Mostly Normal', 'Needs Attention', 'Consult Doctor Soon'],
    },
    patientSummary: { type: Type.STRING },
    parameters: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          value: { type: Type.STRING },
          valueNum: { type: Type.NUMBER, nullable: true },
          unit: { type: Type.STRING },
          referenceRange: { type: Type.STRING },
          refLow: { type: Type.NUMBER, nullable: true },
          refHigh: { type: Type.NUMBER, nullable: true },
          category: { type: Type.STRING },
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
          'valueNum',
          'unit',
          'referenceRange',
          'refLow',
          'refHigh',
          'category',
          'status',
          'meaning',
          'whatItMeansForYou',
        ],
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
    questionsForDoctor: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    disclaimer: { type: Type.STRING },
  },
  required: [
    'isMedicalReport',
    'reportType',
    'overallStatus',
    'patientSummary',
    'parameters',
    'urgentFlag',
    'questionsForDoctor',
    'disclaimer',
  ],
};

export const INSIGHTS_SYSTEM_INSTRUCTION =
  'Based ONLY on the provided core medical report JSON, generate concise patient-friendly insights in the requested language. Keep every string short. Do NOT diagnose or prescribe supplements or medicines. For dietPlan, suggest common Indian vegetarian-friendly foods. For followUpTests, give general non-prescriptive guidance only. For glossary, include at most 6 key medical terms.';

export const INSIGHTS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    healthScore: { type: Type.INTEGER },
    bodySystems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          system: {
            type: Type.STRING,
            enum: ['Heart', 'Liver', 'Kidney', 'Thyroid', 'Blood', 'Pancreas', 'Other'],
          },
          status: {
            type: Type.STRING,
            enum: ['Normal', 'Watch', 'Attention'],
          },
          note: { type: Type.STRING },
        },
        required: ['system', 'status', 'note'],
      },
    },
    dietPlan: {
      type: Type.OBJECT,
      properties: {
        eat: { type: Type.ARRAY, items: { type: Type.STRING } },
        limit: { type: Type.ARRAY, items: { type: Type.STRING } },
        sampleDay: {
          type: Type.OBJECT,
          properties: {
            breakfast: { type: Type.STRING },
            lunch: { type: Type.STRING },
            dinner: { type: Type.STRING },
            snacks: { type: Type.STRING },
          },
          required: ['breakfast', 'lunch', 'dinner', 'snacks'],
        },
      },
      required: ['eat', 'limit', 'sampleDay'],
    },
    followUpTests: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          test: { type: Type.STRING },
          why: { type: Type.STRING },
          whenToRepeat: { type: Type.STRING },
        },
        required: ['test', 'why', 'whenToRepeat'],
      },
    },
    glossary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          meaning: { type: Type.STRING },
        },
        required: ['term', 'meaning'],
      },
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
  },
  required: [
    'healthScore',
    'bodySystems',
    'dietPlan',
    'followUpTests',
    'glossary',
    'lifestyleTips',
  ],
};

export const COMPARE_SYSTEM_INSTRUCTION =
  'Compare the older and newer medical report analyses using ONLY the provided data. Write in simple words in the requested language. Do NOT diagnose, do NOT prescribe medicines or dosages, and do NOT invent missing values.';

export const COMPARE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overallTrend: {
      type: Type.STRING,
      enum: ['Improved', 'Similar', 'Worsened'],
    },
    summary: { type: Type.STRING },
    changes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          oldValue: { type: Type.STRING },
          newValue: { type: Type.STRING },
          unit: { type: Type.STRING },
          direction: {
            type: Type.STRING,
            enum: ['up', 'down', 'same'],
          },
          verdict: {
            type: Type.STRING,
            enum: ['Improved', 'Worsened', 'Unchanged'],
          },
        },
        required: ['name', 'oldValue', 'newValue', 'unit', 'direction', 'verdict'],
      },
    },
  },
  required: ['overallTrend', 'summary', 'changes'],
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
  return process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
}

export function getFastConfig(model, extra = {}) {
  const is25 = String(model || '').includes('2.5');
  return {
    temperature: 0.2,
    thinkingConfig: is25 ? { thinkingBudget: 0 } : { thinkingLevel: 'MINIMAL' },
    maxOutputTokens: 8192,
    httpOptions: { timeout: 90000 },
    ...extra,
  };
}

export async function generateWithFlashFailover(ai, contents, extraConfig = {}) {
  const primaryModel = getGeminiModel();
  const candidates = Array.from(
    new Set([
      primaryModel,
      'gemini-3.1-flash-lite',
      'gemini-flash-lite-latest',
      'gemini-3-flash-preview',
    ])
  );

  let lastErr;
  for (let i = 0; i < candidates.length; i += 1) {
    const model = candidates[i];
    try {
      return await ai.models.generateContent({
        model,
        contents,
        config: getFastConfig(model, extraConfig),
      });
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || '');
      const status = err?.status || err?.statusCode;
      const retriable =
        err?.name === 'TimeoutError' ||
        err?.name === 'AbortError' ||
        status === 429 ||
        status === 503 ||
        /\b(429|503|504)\b|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|timeout|timed out/i.test(
          msg
        );
      if (!retriable || i === candidates.length - 1) {
        throw err;
      }
    }
  }
  throw lastErr;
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

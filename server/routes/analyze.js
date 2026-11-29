import { Router } from 'express';
import { connectDB } from '../lib/db.js';
import UsageLog from '../models/UsageLog.js';
import {
  ALLOWED_LANGUAGES,
  CORE_REPORT_SCHEMA,
  CORE_SYSTEM_INSTRUCTION,
  getFastConfig,
  getGeminiClient,
  getGeminiModel,
  mapGeminiError,
  parseJsonDefensively,
} from '../lib/gemini.js';

const router = Router();

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);
const MAX_DECODED_BYTES = 4 * 1024 * 1024;

function logUsageFireAndForget(parsed, language) {
  const abnormalCount = Array.isArray(parsed.parameters)
    ? parsed.parameters.filter((p) => p?.status && p.status !== 'Normal').length
    : 0;

  connectDB()
    .then((conn) => {
      if (!conn) return;
      return UsageLog.create({
        reportType: parsed.reportType || 'Unknown',
        abnormalCount,
        language,
        createdAt: new Date(),
      });
    })
    .catch(() => {
      // Never block or fail response if DB is unavailable
    });
}

router.post('/', async (req, res) => {
  const { fileBase64, mimeType, language = 'English', age, gender } = req.body || {};

  if (!fileBase64 || typeof fileBase64 !== 'string') {
    return res.status(400).json({ error: 'Please upload a medical report file.' });
  }

  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return res.status(400).json({
      error: 'Unsupported file type. Please upload JPG, PNG, WEBP, or PDF.',
    });
  }

  const cleanBase64 = fileBase64.replace(/^data:[^;]+;base64,/, '').trim();
  if (!cleanBase64) {
    return res.status(400).json({ error: 'Uploaded file appears to be empty.' });
  }

  const decodedBytes = Buffer.from(cleanBase64, 'base64').byteLength;
  if (decodedBytes === 0) {
    return res.status(400).json({ error: 'Invalid file data.' });
  }
  if (decodedBytes > MAX_DECODED_BYTES) {
    return res.status(400).json({
      error: 'File is too large. Please upload a file smaller than 4 MB.',
    });
  }

  const targetLanguage = ALLOWED_LANGUAGES.has(language) ? language : 'English';
  const patientContext = [
    age ? `Age: ${age}` : null,
    gender ? `Gender: ${gender}` : null,
  ]
    .filter(Boolean)
    .join(', ');

  const instruction = [
    `Analyze this uploaded document in ${targetLanguage}.`,
    patientContext ? `Patient context: ${patientContext}.` : null,
    'Return ONLY the compact core fields: patientSummary (max 3 short sentences), parameters (meaning max 10 words; whatItMeansForYou max 20 words only if abnormal else empty string), urgentFlag, 5 short questionsForDoctor, disclaimer.',
    'If the document is not a medical or lab report, set isMedicalReport to false.',
  ]
    .filter(Boolean)
    .join(' ');

  try {
    const ai = getGeminiClient();
    const primaryModel = getGeminiModel();
    const requestContents = [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: instruction },
        ],
      },
    ];

    const callModel = (model) =>
      ai.models.generateContent({
        model,
        contents: requestContents,
        config: getFastConfig(model, {
          systemInstruction: CORE_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: CORE_REPORT_SCHEMA,
          abortSignal: AbortSignal.timeout(22000),
        }),
      });

    let response;
    try {
      response = await callModel(primaryModel);
    } catch (firstErr) {
      const fallbackModel = 'gemini-3.1-flash-lite';
      const isTimeoutOrBusy =
        firstErr?.name === 'TimeoutError' ||
        firstErr?.name === 'AbortError' ||
        firstErr?.status === 429 ||
        firstErr?.status === 503;
      if (isTimeoutOrBusy && primaryModel !== fallbackModel) {
        response = await callModel(fallbackModel);
      } else {
        throw firstErr;
      }
    }

    const parsed = parseJsonDefensively(response?.text);

    if (parsed.isMedicalReport === false) {
      return res.status(422).json({ error: "This doesn't look like a medical report." });
    }

    logUsageFireAndForget(parsed, targetLanguage);
    return res.json(parsed);
  } catch (err) {
    if (err instanceof SyntaxError || /Empty response from AI/i.test(err?.message)) {
      return res.status(502).json({
        error: 'Could not read the AI response clearly. Please try again.',
      });
    }

    const mapped = mapGeminiError(err);
    return res.status(mapped.status).json({ error: mapped.message });
  }
});

export default router;

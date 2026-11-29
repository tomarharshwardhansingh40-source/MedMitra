import { Router } from 'express';
import mongoose from 'mongoose';
import UsageLog from '../models/UsageLog.js';
import {
  getGeminiClient,
  getGeminiModel,
  mapGeminiError,
  parseJsonDefensively,
  REPORT_RESPONSE_SCHEMA,
  SYSTEM_INSTRUCTION,
} from '../lib/gemini.js';

const router = Router();

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);
const ALLOWED_LANGUAGES = new Set(['English', 'Hindi', 'Hinglish']);
const MAX_DECODED_BYTES = 4 * 1024 * 1024;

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
    'Return exactly 5 practical questionsForDoctor.',
    'Return lifestyleTips using categories from Diet, Exercise, Sleep, Habits.',
    'If the document is not a medical or lab report, set isMedicalReport to false.',
  ]
    .filter(Boolean)
    .join(' ');

  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: getGeminiModel(),
      contents: [
        {
          role: 'user',
          parts: [
            { inlineData: { mimeType, data: cleanBase64 } },
            { text: instruction },
          ],
        },
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: REPORT_RESPONSE_SCHEMA,
      },
    });

    const parsed = parseJsonDefensively(response?.text);

    if (parsed.isMedicalReport === false) {
      return res.status(422).json({ error: "This doesn't look like a medical report." });
    }

    // Anonymous usage log (strictly metadata only; ignore DB failures silently)
    if (mongoose.connection.readyState === 1) {
      const abnormalCount = Array.isArray(parsed.parameters)
        ? parsed.parameters.filter((p) => p?.status && p.status !== 'Normal').length
        : 0;
      try {
        await UsageLog.create({
          reportType: parsed.reportType || 'Unknown',
          abnormalCount,
          language: targetLanguage,
          createdAt: new Date(),
        });
      } catch {
        // Ignore DB logging errors silently
      }
    }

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

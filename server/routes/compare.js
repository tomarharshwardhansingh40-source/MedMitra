import { Router } from 'express';
import {
  ALLOWED_LANGUAGES,
  COMPARE_RESPONSE_SCHEMA,
  COMPARE_SYSTEM_INSTRUCTION,
  getFastConfig,
  getGeminiClient,
  getGeminiModel,
  mapGeminiError,
  parseJsonDefensively,
} from '../lib/gemini.js';

const router = Router();
const MAX_COMPARE_JSON_BYTES = 200 * 1024;

router.post('/', async (req, res) => {
  const { oldAnalysis, newAnalysis, language = 'English' } = req.body || {};

  if (!oldAnalysis || typeof oldAnalysis !== 'object' || !newAnalysis || typeof newAnalysis !== 'object') {
    return res.status(400).json({
      error: 'Both oldAnalysis and newAnalysis objects are required.',
    });
  }

  const serializedOld = JSON.stringify(oldAnalysis);
  const serializedNew = JSON.stringify(newAnalysis);

  if (Buffer.byteLength(serializedOld, 'utf8') + Buffer.byteLength(serializedNew, 'utf8') > MAX_COMPARE_JSON_BYTES) {
    return res.status(400).json({
      error: 'Comparison payload is too large.',
    });
  }

  const targetLanguage = ALLOWED_LANGUAGES.has(language) ? language : 'English';
  const prompt = `Language: ${targetLanguage}\n\nOlder Analysis:\n${serializedOld}\n\nNewer Analysis:\n${serializedNew}`;

  try {
    const ai = getGeminiClient();
    const model = getGeminiModel();
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      config: getFastConfig(model, {
        systemInstruction: COMPARE_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: COMPARE_RESPONSE_SCHEMA,
      }),
    });

    const parsed = parseJsonDefensively(response?.text);
    return res.json(parsed);
  } catch (err) {
    if (err instanceof SyntaxError || /Empty response from AI/i.test(err?.message)) {
      return res.status(502).json({
        error: 'Could not compare the reports clearly. Please try again.',
      });
    }

    const mapped = mapGeminiError(err);
    return res.status(mapped.status).json({ error: mapped.message });
  }
});

export default router;

import { Router } from 'express';
import {
  ALLOWED_LANGUAGES,
  getFastConfig,
  getGeminiClient,
  getGeminiModel,
  INSIGHTS_SCHEMA,
  INSIGHTS_SYSTEM_INSTRUCTION,
  mapGeminiError,
  parseJsonDefensively,
} from '../lib/gemini.js';

const router = Router();
const MAX_INSIGHTS_JSON_BYTES = 150 * 1024;

router.post('/', async (req, res) => {
  const { coreAnalysis, language = 'English' } = req.body || {};

  if (!coreAnalysis || typeof coreAnalysis !== 'object') {
    return res.status(400).json({ error: 'coreAnalysis object is required.' });
  }

  const serialized = JSON.stringify(coreAnalysis);
  if (Buffer.byteLength(serialized, 'utf8') > MAX_INSIGHTS_JSON_BYTES) {
    return res.status(400).json({ error: 'Payload is too large.' });
  }

  const targetLanguage = ALLOWED_LANGUAGES.has(language) ? language : 'English';
  const prompt = `Language: ${targetLanguage}\n\nCore Report JSON:\n${serialized}`;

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
        systemInstruction: INSIGHTS_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: INSIGHTS_SCHEMA,
      }),
    });

    const parsed = parseJsonDefensively(response?.text);
    return res.json(parsed);
  } catch (err) {
    if (err instanceof SyntaxError || /Empty response from AI/i.test(err?.message)) {
      return res.status(502).json({
        error: 'Could not generate insights clearly. Please try again.',
      });
    }

    const mapped = mapGeminiError(err);
    return res.status(mapped.status).json({ error: mapped.message });
  }
});

export default router;

import { Router } from 'express';
import { getGeminiClient, getGeminiModel, mapGeminiError } from '../lib/gemini.js';

const router = Router();

const ALLOWED_LANGUAGES = new Set(['English', 'Hindi', 'Hinglish']);

const CHAT_SYSTEM_INSTRUCTION =
  "Answer ONLY using the provided report summary. Use simple words in the requested language, max 5 sentences. If asked to diagnose, prescribe, or give dosages, politely refuse and advise consulting a doctor. If the answer isn't in the summary, say so.";

router.post('/', async (req, res) => {
  const { question, reportSummary, language = 'English' } = req.body || {};

  if (!question || typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ error: 'Please enter a question.' });
  }

  const trimmedQuestion = question.trim();
  if (trimmedQuestion.length >= 500) {
    return res.status(400).json({ error: 'Question must be under 500 characters.' });
  }

  if (!reportSummary || typeof reportSummary !== 'string' || !reportSummary.trim()) {
    return res.status(400).json({ error: 'Report summary is required to answer questions.' });
  }

  const targetLanguage = ALLOWED_LANGUAGES.has(language) ? language : 'English';
  const prompt = `Language: ${targetLanguage}\n\nReport Summary:\n${reportSummary.trim()}\n\nPatient Question:\n${trimmedQuestion}`;

  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: getGeminiModel(),
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      config: {
        systemInstruction: CHAT_SYSTEM_INSTRUCTION,
      },
    });

    const answer = response?.text?.trim();
    if (!answer) {
      return res.status(502).json({
        error: 'Could not generate an answer right now. Please try again.',
      });
    }

    return res.json({ answer });
  } catch (err) {
    const mapped = mapGeminiError(err);
    return res.status(mapped.status).json({ error: mapped.message });
  }
});

export default router;

import { Router } from 'express';
import { generateAgentReply, validateAgentInput } from '../lib/agent.js';
import { mapGeminiError } from '../lib/gemini.js';

const router = Router();

router.post('/', async (req, res) => {
  const {
    question,
    history,
    report,
    reportSummary,
    language = 'English',
  } = req.body || {};

  const resolvedReport = report || (reportSummary ? { summary: reportSummary } : null);
  const validated = validateAgentInput({
    question,
    history,
    report: resolvedReport,
    language,
  });

  if (validated.error) {
    return res.status(validated.status).json({ error: validated.error });
  }

  try {
    const answer = await generateAgentReply(validated);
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

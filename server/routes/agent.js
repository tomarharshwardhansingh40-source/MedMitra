import { Router } from 'express';
import { streamAgentReply, validateAgentInput } from '../lib/agent.js';
import { mapGeminiError } from '../lib/gemini.js';

const router = Router();

router.post('/', async (req, res) => {
  const { question, history, report, language = 'English' } = req.body || {};

  const validated = validateAgentInput({ question, history, report, language });
  if (validated.error) {
    return res.status(validated.status).json({ error: validated.error });
  }

  const abortController = new AbortController();
  let clientClosed = false;

  req.on('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
      abortController.abort();
    }
  });

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  try {
    const stream = await streamAgentReply(validated, abortController.signal);
    for await (const chunk of stream) {
      if (clientClosed || res.writableEnded) break;
      const text = chunk?.text;
      if (text) {
        res.write(text);
      }
    }
    if (!res.writableEnded) {
      res.end();
    }
  } catch (err) {
    if (clientClosed || abortController.signal.aborted) {
      if (!res.writableEnded) res.end();
      return;
    }

    const mapped = mapGeminiError(err);
    if (!res.headersSent) {
      return res.status(mapped.status).json({ error: mapped.message });
    }
    if (!res.writableEnded) {
      res.write(`\n[Error: ${mapped.message}]`);
      res.end();
    }
  }
});

export default router;

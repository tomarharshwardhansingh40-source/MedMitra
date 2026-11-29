import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import analyzeRouter from './routes/analyze.js';
import insightsRouter from './routes/insights.js';
import agentRouter from './routes/agent.js';
import chatRouter from './routes/chat.js';
import compareRouter from './routes/compare.js';

const app = express();

app.set('trust proxy', 1);

const allowedOrigins = new Set(['http://localhost:5173']);
if (process.env.CLIENT_URL) {
  process.env.CLIENT_URL.split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
    .forEach((origin) => allowedOrigins.add(origin));
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

// Lightweight health route before rate limiter / JSON parser
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use(express.json({ limit: '6mb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again in a minute.' },
});

app.use('/api', limiter);

app.use('/api/analyze', analyzeRouter);
app.use('/api/insights', insightsRouter);
app.use('/api/agent', agentRouter);
app.use('/api/chat', chatRouter);
app.use('/api/compare', compareRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Central error handler
app.use((err, req, res, _next) => {
  if (err?.type === 'entity.too.large' || err?.status === 413) {
    return res.status(400).json({ error: 'Request payload is too large.' });
  }
  const status = err?.status || err?.statusCode || 500;
  const message = err?.message || 'Internal server error';
  return res.status(status).json({ error: message });
});

export default app;

# ReportSaathi

**ReportSaathi: understand your medical report in your language.**

A privacy-first, mobile-first web app that explains lab reports in plain words across 7 Indian languages (`English`, `Hindi`, `Hinglish`, `Marathi`, `Tamil`, `Bengali`, `Gujarati`), maps affected body systems, suggests Indian vegetarian-friendly diet tips, and prepares 5 doctor-visit questions — without ever storing uploaded reports.

## Local Development

### Frontend (root)

```bash
npm install
cp .env.example .env
npm run dev
```

### Backend (`/server`)

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

### Frontend (Vercel Root Project)

- `VITE_API_URL` — Backend base URL (e.g., `https://your-server.vercel.app`)
- `VITE_USE_MOCK` — `false` for live Gemini analysis (with automatic mock fallback), or `true` for offline demo mode

### Backend (`/server` Vercel Project)

- `GEMINI_API_KEY` — Google Gemini API key
- `GEMINI_MODEL` — Gemini Flash model name (e.g., `gemini-3-flash-preview`)
- `MONGODB_URI` — MongoDB connection string for anonymous `UsageLog` metadata *(optional; skipped if omitted)*
- `CLIENT_URL` — Deployed frontend origin URL (e.g., `https://your-frontend.vercel.app`)

## Disclaimer

Educational information only. Not a medical diagnosis. Consult a qualified doctor.

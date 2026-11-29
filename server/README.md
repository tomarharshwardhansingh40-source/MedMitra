# ReportSaathi Server

Express + Gemini (`@google/genai`) API for explaining medical reports in plain language. Compatible with local Node development and Vercel serverless functions.

## Run Locally

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

The server listens on `http://localhost:8000` by default.

## Environment Variables

- `GEMINI_API_KEY` — Google Gemini API key (required for `/api/analyze` and `/api/chat`)
- `GEMINI_MODEL` — Gemini model name (defaults to `gemini-2.5-flash`)
- `MONGODB_URI` — MongoDB connection string for anonymous `UsageLog` entries (optional; skipped if omitted)
- `CLIENT_URL` — Frontend origin(s), comma-separated, e.g. `https://your-app.vercel.app` (`http://localhost:5173` is always allowed)
- `PORT` — Local dev port (defaults to `8000`)

## Sample Curl Commands

Health check:

```bash
curl http://localhost:8000/api/health
```

Analyze a report (replace `<BASE64_DATA>` with base64 image/PDF without prefix):

```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"fileBase64":"<BASE64_DATA>","mimeType":"image/jpeg","language":"English","age":34,"gender":"Female"}'
```

Ask a follow-up question:

```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question":"Is 11.4 hemoglobin very low?","reportSummary":"Hemoglobin is 11.4 g/dL (reference 12.0 - 15.5 g/dL), mildly low.","language":"English"}'
```

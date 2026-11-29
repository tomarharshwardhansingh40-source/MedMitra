# ReportSaathi Server

Express + Gemini (`@google/genai`) API for explaining medical reports in plain language, answering follow-up questions, and comparing two reports. Compatible with local Node development and Vercel serverless functions.

## Run Locally

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

The server listens on `http://localhost:8000` by default.

## Environment Variables

- `GEMINI_API_KEY` — Google Gemini API key (required for `/api/analyze`, `/api/chat`, and `/api/compare`)
- `GEMINI_MODEL` — Gemini model name (defaults to `gemini-3-flash-preview`)
- `MONGODB_URI` — MongoDB connection string for anonymous `UsageLog` entries (optional; skipped if omitted)
- `CLIENT_URL` — Frontend origin(s), comma-separated, e.g. `https://your-app.vercel.app` (`http://localhost:5173` is always allowed)
- `PORT` — Local dev port (defaults to `8000`)

## Supported Languages

`English`, `Hindi`, `Hinglish`, `Marathi`, `Tamil`, `Bengali`, `Gujarati`

## Endpoints & Sample Curl Commands

Health check (`GET /api/health`):

```bash
curl http://localhost:8000/api/health
```

Analyze a report (`POST /api/analyze` — returns `healthScore`, `bodySystems`, `dietPlan`, `followUpTests`, `glossary`, `parameters`, `questionsForDoctor`, `lifestyleTips`, `urgentFlag`, `disclaimer`):

```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"fileBase64":"<BASE64_DATA>","mimeType":"image/jpeg","language":"English","age":34,"gender":"Female"}'
```

Ask a follow-up question (`POST /api/chat`):

```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question":"Is 11.4 hemoglobin very low?","reportSummary":"Hemoglobin is 11.4 g/dL (reference 12.0 - 15.5 g/dL), mildly low.","language":"English"}'
```

Compare two reports (`POST /api/compare`):

```bash
curl -X POST http://localhost:8000/api/compare \
  -H "Content-Type: application/json" \
  -d '{"oldAnalysis":{"parameters":[{"name":"Hemoglobin","value":"10.8","unit":"g/dL","status":"Low"}]},"newAnalysis":{"parameters":[{"name":"Hemoglobin","value":"11.4","unit":"g/dL","status":"Low"}]},"language":"English"}'
```

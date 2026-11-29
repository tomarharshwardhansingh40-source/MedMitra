# ReportSaathi Server

Express + Gemini (`@google/genai`) API for explaining medical reports in plain language, streaming Saathi agent Q&A, generating stage-2 insights, and comparing two reports. Compatible with local Node development and Vercel serverless functions (`bom1`).

## Run Locally

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

The server listens on `http://localhost:8000` by default.

## Environment Variables

- `GEMINI_API_KEY` — Google Gemini API key
- `GEMINI_MODEL` — Gemini Flash model name (defaults to `gemini-3-flash-preview`)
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

Stage 1 — Core report extraction (`POST /api/analyze` — returns `parameters` including `valueNum`, `refLow`, `refHigh`, `category`, plus `patientSummary`, `questionsForDoctor`, `urgentFlag`, `disclaimer`):

```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"fileBase64":"<BASE64_DATA>","mimeType":"image/jpeg","language":"English","age":34,"gender":"Female"}'
```

Stage 2 — Background insights (`POST /api/insights`):

```bash
curl -X POST http://localhost:8000/api/insights \
  -H "Content-Type: application/json" \
  -d '{"coreAnalysis":{"reportType":"CBC","overallStatus":"Needs Attention","parameters":[]},"language":"English"}'
```

Streaming Saathi agent (`POST /api/agent` — streams plain-text chunks; use `curl -N` for unbuffered streaming):

```bash
curl -N -X POST http://localhost:8000/api/agent \
  -H "Content-Type: application/json" \
  -d '{"question":"Is my hemoglobin very low?","history":[],"report":{"core":{"reportType":"CBC","parameters":[{"name":"Hemoglobin","value":"11.4","valueNum":11.4,"unit":"g/dL","refLow":12,"refHigh":15.5,"status":"Low"}]}},"language":"English"}'
```

Non-streaming chat (`POST /api/chat`):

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

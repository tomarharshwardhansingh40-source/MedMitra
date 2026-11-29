# ReportSaathi: Product Requirements Document

Working name: ReportSaathi (alternatives: LabLingo, Samjho). Hackathon MVP, 2-hour build. Stack: MERN + Google Gemini API, deployed on Vercel. Status: Draft v1.

## 1. Overview

ReportSaathi is a web app that helps patients understand their medical lab reports. The user uploads a photo or PDF of a report, picks a language (English, Hindi or Hinglish), and within seconds gets every test value explained in plain words, color-coded as normal or needing attention, along with the questions to ask their doctor and general lifestyle tips. It never diagnoses and never stores the report.

**One-line pitch:** Understand your medical report in 30 seconds, in your own language.

## 2. Problem Statement

Most patients leave a lab or clinic holding a report full of numbers, abbreviations and reference ranges they cannot read. The consequences are real:

- Some people panic over a value that is only slightly out of range.
- Others ignore a result that genuinely needs attention.
- Doctors have only a few minutes per patient, so many questions never get asked.
- Most reports are in English with medical jargon, which is a barrier for Hindi-speaking and elderly users.

Every judge, and almost every family, has seen this happen.

## 3. Target Users

- **Primary:** Adults (25-65) in India who receive routine blood tests, thyroid, lipid, sugar or liver/kidney panels and have no medical background.
- **Secondary:** Adult children checking their parents' reports; elderly patients helped by family.
- **Not for:** Clinicians, or anyone seeking a diagnosis or treatment decision.

## 4. Goals and Non-Goals

**Goals**

- Turn a report into a clear, color-coded, plain-language explanation in under 30 seconds.
- Support English, Hindi and Hinglish output.
- Help the user walk into the doctor's room with the right questions.
- Protect privacy: no report is stored.
- Deliver a stable, live-demoable MVP in 2 hours.

**Non-goals (explicitly out of scope)**

- Diagnosing any disease or naming a condition as certain.
- Recommending medicines, supplements or dosages.
- User accounts, login, or long-term health records.
- Doctor booking, payments, or telemedicine.
- Handwritten prescriptions, X-rays, scans or ECG interpretation.

## 5. User Stories

- As a patient, I want to upload my report and see which values are normal or off, so I know whether to worry.
- As a Hindi-speaking user, I want the explanation in Hindi, so I can understand without help.
- As a patient, I want a list of questions to ask my doctor, so I use the appointment well.
- As a user, I want to ask a follow-up like "What does high LDL mean?", so I can learn more.
- As a user, I want to be told clearly if something looks urgent, so I act in time.
- As a privacy-conscious user, I want to know my report is not saved.
- As an elderly user, I want the summary read aloud, so I do not have to read small text.

## 6. Functional Requirements

### Must have (MVP)

- **F1. Upload:** Drag-and-drop or pick an image (JPG, PNG, WebP) or PDF. Show a preview. Compress images client-side to stay under about 3 MB.
- **F2. Language and context:** Choose English, Hindi or Hinglish. Optional age and gender.
- **F3. Analysis:** Backend sends the file to Gemini and returns structured JSON: report type, summary, overall status, per-test values with status, attention points, doctor questions, lifestyle tips, urgent flag, disclaimer.
- **F4. Results UI:** Overall status banner, patient summary, parameter cards with color-coded badges (Normal, Low, High, Critical) and a range bar, filter tabs (All, Needs Attention, Normal).
- **F5. Doctor questions:** Five suggested questions with a copy button.
- **F6. Disclaimer:** Always visible banner and footer text: educational information only, not a medical diagnosis.
- **F7. Error handling:** Friendly messages for non-medical files, oversized files, rate limits and network failures.

### Should have

- **F8. Urgent alert:** A prominent red card when any value is critical.
- **F9. Follow-up chat:** Ask questions answered only from the analyzed report; refuses diagnosis and dosage questions.
- **F10. Summary chart:** Count of Normal, Low, High and Critical values.
- **F11. Download as PDF:** Summary plus doctor questions to carry to the clinic.
- **F12. Read aloud:** Browser text-to-speech, including Hindi (hi-IN).

### Could have (only if time remains)

- Lifestyle tips as tabs (Diet, Exercise, Sleep, Habits) with animations.
- Dark mode.
- Sample report button for instant demo.

## 7. User Flow

1. Land on the hero page and tap the call to action.
2. Upload a report and pick a language.
3. Tap "Explain my report"; a scanning animation plays while Gemini works.
4. See the status banner, summary and color-coded parameters.
5. Expand any test to read what it measures and what it means for the user.
6. Review doctor questions, copy or download them.
7. Optionally ask follow-up questions or listen to the summary.
8. Close the tab; nothing is saved.

## 8. AI Design

- **Model:** A current Gemini Flash model, set through an environment variable for easy switching. Multimodal input (image or PDF) is sent inline.
- **Output control:** JSON response mode with a response schema, so the UI always receives valid structure.
- **Prompt rules:**
  - Extract values exactly as printed; never invent a value.
  - Compare against the reference range printed on the report; if missing, use standard adult ranges and say so.
  - Use simple everyday words in the chosen language.
  - Never diagnose, never name medicines or dosages, never state a person is definitely ill. Use phrases such as "may indicate" and "worth discussing with your doctor".
  - Set the urgent flag when any value is critically abnormal.
  - If the file is not a medical report, return a not-a-report response.
- **Chat guardrail:** The follow-up route receives only the analyzed summary and must answer from it alone.

## 9. System Architecture

- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Axios, Recharts, jsPDF. Hosted on Vercel.
- **Backend:** Node.js, Express, Mongoose, @google/genai. Hosted on Vercel as a serverless function.
- **Database:** MongoDB Atlas (free tier). Stores only anonymous usage summaries.
- **Flow:** Browser compresses the file, converts it to base64 and posts to `/api/analyze`. The server validates, calls Gemini, returns JSON, and logs an anonymous summary.

### API Contract

- `POST /api/analyze` takes fileBase64, mimeType, language, optional age and gender. Returns the analysis JSON. Errors: 400 invalid input, 422 not a medical report, 429 rate limited, 500 server error.
- `POST /api/chat` takes question, reportSummary, language. Returns a short answer.
- `GET /api/health` returns ok true.

### Data Model

- **Usage log (MongoDB):** reportType, abnormalCount, language, createdAt. No file, no raw text, no personal identifiers.

## 10. Non-Functional Requirements

- **Performance:** Result within about 30 seconds for a 1-2 page report.
- **Size limits:** Files above about 4 MB are rejected (Vercel request limit is around 4.5 MB and base64 adds roughly 33%).
- **Responsiveness:** Mobile-first layout; works on a phone camera upload.
- **Accessibility:** Color is never the only status signal (badges carry text); readable contrast; read-aloud support.
- **Reliability:** Rate limit of 10 requests per minute per IP; defensive JSON parsing.
- **Security:** API keys only in backend environment variables; CORS restricted to the frontend URL; no secrets in the client.

## 11. Privacy, Safety and Compliance

- Reports are processed in memory and never persisted; the report is not logged.
- Report data is kept in React state only, with no localStorage.
- Clear privacy note on the upload card.
- Persistent disclaimer: educational information only, always consult a qualified doctor.
- No medicine or dosage advice, and no definitive diagnoses.
- Urgent values trigger a prompt to contact a doctor promptly.
- Demo only with fake or anonymized reports, never a real person's report.
- Note for judges: a production version would need review against India's Digital Personal Data Protection Act and medical-advice regulations.

## 12. Success Metrics

**Hackathon**

- Live demo completes end to end without failure.
- Analysis returns in under 30 seconds on the demo report.
- Judges can state the problem and the user after a one-minute pitch.

**Product (post-launch ideas)**

- Percentage of uploads that produce a valid analysis.
- Median time to result.
- Share of users who copy or download doctor questions.
- Follow-up chat usage rate.
- Language split between English, Hindi and Hinglish.

## 13. Risks and Mitigations

- **AI misreads values or hallucinates.** Instruct extraction exactly as printed, show original values next to explanations, and keep the disclaimer prominent.
- **User treats output as a diagnosis.** Neutral "may indicate" language, disclaimer banner, and a "consult your doctor" prompt.
- **Large files break the request limit.** Client-side compression and a clear size error.
- **Slow Gemini response or serverless timeout.** Flash model, demo with a short report, and a prepared fallback screenshot.
- **Venue Wi-Fi fails.** Pre-recorded demo video and sample result ready.
- **Privacy concerns.** No storage of reports, in-memory processing only, and fake demo data.
- **Blurry or rotated photos.** Tips on the upload card and an error asking for a clearer image.

## 14. Two-Hour Build Plan

- **0:00-0:15:** Finalize the name, test the Gemini prompt in AI Studio with a sample report, and lock the JSON schema.
- **0:15-0:50:** Build the backend: `/api/analyze`, `/api/health`, validation, rate limit; verify with curl.
- **0:50-1:25:** Connect the frontend to the API; results UI, parameter cards, status banner, disclaimer.
- **1:25-1:45:** Deploy backend and frontend on Vercel, set environment variables, fix CORS.
- **1:45-2:00:** Add the sample report, test the full demo twice, and rehearse the one-minute pitch.

**Cut order if time runs short:** dark mode, then lifestyle tab animations, then PDF download, then read-aloud, then follow-up chat. Never cut the disclaimer, the urgent flag or the core upload-to-results flow.

## 15. Demo Plan

1. Open the live Vercel link on a laptop, with the same app ready on a phone.
2. Upload a prepared sample blood report with fake values.
3. Show the Hindi explanation, the red and amber flagged values, and the doctor questions.
4. Ask one follow-up in the chat, then play the read-aloud.
5. End on the disclaimer and the privacy statement.

Expected judge questions to prepare for: safety and diagnosis risk, privacy, accuracy, and what comes next.

## 16. Future Scope

- Trend tracking across multiple reports for the same person.
- Regional languages beyond Hindi (Marathi, Tamil, Bengali and others).
- Family health profiles and shareable summaries for doctors.
- Prescription and medicine-strip reading.
- WhatsApp bot for low-bandwidth users.
- Partnerships with diagnostic labs for verified, structured report data.

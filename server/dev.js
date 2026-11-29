import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 8000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`ReportSaathi server listening on http://localhost:${PORT}`);
  });
}

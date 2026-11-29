import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const { default: app } = await import('./app.js');

const PORT = Number(process.env.PORT) || 8000;

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ReportSaathi server listening on http://0.0.0.0:${PORT}`);
  });
}

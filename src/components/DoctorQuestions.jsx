import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Check, ClipboardCopy, Download, Stethoscope } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

const DoctorQuestions = memo(function DoctorQuestions({
  questions = [],
  reportType,
  overallStatus,
  patientSummary,
  healthScore,
  disclaimer,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    if (!questions.length) return;
    const formatted = questions.map((q, idx) => `${idx + 1}. ${q}`).join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      toast.success('Questions copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy automatically');
    }
  };

  const handleDownloadPdf = async () => {
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 44;
      const contentWidth = pageWidth - margin * 2;
      let y = 52;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(79, 70, 229);
      doc.text('ReportSaathi — Visit Summary', margin, y);

      y += 24;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(71, 85, 105);
      const scoreText =
        typeof healthScore === 'number' ? `  |  Health Score: ${healthScore}/100` : '';
      doc.text(
        `${reportType || 'Medical Report'}  |  Status: ${overallStatus || 'Reviewed'}${scoreText}`,
        margin,
        y
      );

      y += 26;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(15, 23, 42);
      doc.text('Plain-Language Summary', margin, y);

      y += 18;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(51, 65, 85);
      const summaryLines = doc.splitTextToSize(patientSummary || '', contentWidth);
      doc.text(summaryLines, margin, y);
      y += summaryLines.length * 15 + 20;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(15, 23, 42);
      doc.text('Questions to Ask Your Doctor', margin, y);
      y += 20;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(51, 65, 85);

      questions.forEach((question, index) => {
        const lines = doc.splitTextToSize(`${index + 1}. ${question}`, contentWidth);
        if (y + lines.length * 15 > 760) {
          doc.addPage();
          y = 52;
        }
        doc.text(lines, margin, y);
        y += lines.length * 15 + 10;
      });

      y += 14;
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      const disclaimerLines = doc.splitTextToSize(
        disclaimer ||
          'Educational information only. Not a medical diagnosis. Consult a qualified doctor.',
        contentWidth
      );
      doc.text(disclaimerLines, margin, y);

      doc.save('reportsaathi-doctor-questions.pdf');
      toast.success('PDF downloaded');
    } catch {
      toast.error('Unable to generate PDF right now');
    }
  };

  return (
    <Card>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
            <Stethoscope className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-extrabold text-[var(--text)] sm:text-lg">
              Questions for Your Doctor
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Bring these to your next appointment
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleCopyAll}>
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied-icon"
                  initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="inline-flex items-center text-status-normal dark:text-green-400"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy-icon"
                  initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="inline-flex items-center"
                >
                  <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
            <span>{copied ? 'Copied!' : 'Copy all'}</span>
          </Button>

          <Button variant="primary" size="sm" onClick={handleDownloadPdf}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>

      <ol className="cv-auto mt-4 space-y-2.5">
        {questions.map((question, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-indigo-50/35 p-3 text-xs leading-relaxed text-[var(--text)] transition-colors duration-300 dark:bg-white/5 sm:text-sm"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-500/25 dark:text-cyan-300">
              {idx + 1}
            </span>
            <span>{question}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
});

export default DoctorQuestions;

import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Check, ClipboardCopy, Download, Stethoscope } from 'lucide-react';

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
      doc.setTextColor(13, 148, 136);
      doc.text('ReportSaathi — Visit Summary', margin, y);

      y += 24;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(71, 85, 105);
      const scoreText = typeof healthScore === 'number' ? `  |  Health Score: ${healthScore}/100` : '';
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
    <div className="glass-card rounded-2xl p-5 shadow-card transition-colors duration-300 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
            <Stethoscope className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              Questions for Your Doctor
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bring these to your next appointment
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            onClick={handleCopyAll}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-brand-mint-soft px-3.5 py-2 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied-icon"
                  initial={{ scale: 0.5, opacity: 0 }}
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
                  initial={{ scale: 0.5, opacity: 0 }}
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
          </motion.button>

          <motion.button
            type="button"
            onClick={handleDownloadPdf}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-teal px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </motion.button>
        </div>
      </div>

      <ol className="cv-auto mt-4 space-y-2.5">
        {questions.map((question, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 rounded-xl bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-700 transition-colors duration-300 dark:bg-white/5 dark:text-slate-200 sm:text-sm"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint text-xs font-bold text-brand-teal-dark dark:bg-teal-950 dark:text-brand-neon-teal">
              {idx + 1}
            </span>
            <span>{question}</span>
          </li>
        ))}
      </ol>
    </div>
  );
});

export default DoctorQuestions;

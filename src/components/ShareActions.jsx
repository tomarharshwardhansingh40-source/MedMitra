import toast from 'react-hot-toast';
import { MessageCircle, Printer, Share2 } from 'lucide-react';

export default function ShareActions({ reportType, overallStatus, patientSummary, healthScore }) {
  const buildPlainText = () => {
    const scoreLine = typeof healthScore === 'number' ? `Health Score: ${healthScore}/100\n` : '';
    return `ReportSaathi Summary (${reportType || 'Medical Report'})\nStatus: ${
      overallStatus || 'Reviewed'
    }\n${scoreLine}\n${patientSummary || ''}\n\nEducational info only — consult a qualified doctor.`;
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(buildPlainText())}`;

  const handleNativeShare = async () => {
    const text = buildPlainText();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `ReportSaathi: ${reportType || 'Medical Report Summary'}`,
          text,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      toast.success('Summary copied for sharing');
    } catch {
      toast.error('Unable to share from this browser');
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share on WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-brand-teal-dark transition-colors hover:bg-brand-mint-soft dark:border-white/15 dark:bg-white/5 dark:text-brand-neon-teal"
      >
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share</span>
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
      >
        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Print</span>
      </button>
    </div>
  );
}

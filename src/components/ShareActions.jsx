import toast from 'react-hot-toast';
import { MessageCircle, Printer, Share2 } from 'lucide-react';
import Button from './ui/Button';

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
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share on WhatsApp</span>
      </a>

      <Button variant="secondary" size="sm" onClick={handleNativeShare}>
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share</span>
      </Button>

      <Button variant="ghost" size="sm" onClick={() => window.print()}>
        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Print</span>
      </Button>
    </div>
  );
}

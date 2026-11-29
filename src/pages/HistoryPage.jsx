import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, Clock, Eye, GitCompare, Minus, Trash2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import EmptyIllustration from '../components/ui/EmptyIllustration';
import { compareReports } from '../lib/api';
import { useReport } from '../context/ReportContext';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { history, selectHistoryItem, clearHistory, language } = useReport();
  const [comparing, setComparing] = useState(false);
  const [comparison, setComparison] = useState(null);

  const handleView = (item) => {
    selectHistoryItem(item);
    navigate('/report');
  };

  const handleCompareWithLatest = async (olderItem) => {
    if (history.length < 2) return;
    const latest = history[0];
    setComparing(true);
    try {
      const res = await compareReports({
        oldAnalysis: olderItem.data,
        newAnalysis: latest.data,
        language,
      });
      setComparison({ ...res, oldLabel: olderItem.fileName, newLabel: latest.fileName });
    } finally {
      setComparing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="In-Memory Only"
          title="This-session history"
          subtitle="Stored in React state only — automatically cleared when you close or refresh this tab."
        />
        {history.length > 0 && (
          <Button variant="secondary" size="sm" onClick={clearHistory}>
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear session</span>
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <Card className="text-center">
          <EmptyIllustration
            variant="empty"
            title="No reports analyzed in this session yet"
            subtitle="Upload a lab report or load the sample report to see it here."
          />
          <Link to="/analyze">
            <Button className="mb-3">Analyze a report</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {history.map((item, idx) => (
            <Card key={item.id} className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[var(--text)] sm:text-base">
                    {item.data?.reportType || item.fileName}
                  </p>
                  <Badge tone="brand">{item.language}</Badge>
                  {item.isMock && <Badge tone="neutral">Sample</Badge>}
                </div>
                <p className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {item.timestamp} · {item.fileName} · Status: {item.data?.overallStatus}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant="secondary" size="sm" onClick={() => handleView(item)}>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View</span>
                </Button>
                {idx > 0 && (
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={comparing}
                    onClick={() => handleCompareWithLatest(item)}
                  >
                    <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{comparing ? 'Comparing...' : 'Compare with latest'}</span>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {comparison && (
        <Card className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[var(--text)]">
              Comparison: {comparison.oldLabel} → {comparison.newLabel}
            </h3>
            {comparison.overallTrend && <Badge tone="brand">{comparison.overallTrend}</Badge>}
          </div>
          <p className="text-xs text-[var(--muted)] sm:text-sm">
            {comparison.summary || comparison.trendSummary}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(comparison.changes || []).map((c, idx) => {
              const ArrowIcon =
                c.direction === 'up' ? ArrowUp : c.direction === 'down' ? ArrowDown : Minus;
              return (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] p-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[var(--text)]">{c.name}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {c.oldValue} → {c.newValue} {c.unit || ''}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text)]">
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {c.verdict || c.outcome}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}

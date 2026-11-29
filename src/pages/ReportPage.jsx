import { lazy, Suspense, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ResultSkeletons from '../components/ResultSkeletons';
import { useReport } from '../context/ReportContext';

const ResultsDashboard = lazy(() => import('../components/ResultsDashboard'));
const SaathiAgent = lazy(() => import('../components/SaathiAgent'));

export default function ReportPage() {
  const navigate = useNavigate();
  const {
    data,
    previousAnalysis,
    isMock,
    insightsLoading,
    language,
    desktopChatOpen,
    reset,
    loading,
  } = useReport();

  useEffect(() => {
    if (!data && !loading) {
      toast('Upload a report or try the sample first.');
      navigate('/analyze', { replace: true });
    }
  }, [data, loading, navigate]);

  if (!data) {
    return (
      <div className="mx-auto max-w-[880px] px-4 py-10 sm:px-6">
        <ResultSkeletons />
      </div>
    );
  }

  const handleAnalyzeAnother = () => {
    reset();
    navigate('/analyze');
  };

  return (
    <div
      className={`mx-auto px-4 py-8 sm:px-6 sm:py-12 ${
        desktopChatOpen ? 'max-w-[1300px]' : 'max-w-[880px]'
      }`}
    >
      <div className="flex items-start gap-8">
        <div className="min-w-0 flex-1">
          <Suspense fallback={<ResultSkeletons />}>
            <ResultsDashboard
              data={data}
              previousAnalysis={previousAnalysis}
              isMock={isMock}
              insightsLoading={insightsLoading}
              language={language}
              onReset={handleAnalyzeAnother}
            />
          </Suspense>
        </div>

        <Suspense fallback={null}>
          <SaathiAgent />
        </Suspense>
      </div>
    </div>
  );
}

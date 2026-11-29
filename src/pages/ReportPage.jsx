import { lazy, Suspense, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ResultSkeletons from '../components/ResultSkeletons';
import { useReport } from '../context/ReportContext';

const ResultsDashboard = lazy(() => import('../components/ResultsDashboard'));
const ChatPanel = lazy(() => import('../components/ChatPanel'));

export default function ReportPage() {
  const navigate = useNavigate();
  const {
    data,
    previousAnalysis,
    isMock,
    insightsLoading,
    language,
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
    <div className="mx-auto max-w-[880px] px-4 py-8 sm:px-6 sm:py-12">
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

      <Suspense fallback={null}>
        <ChatPanel reportSummary={data.patientSummary} language={language} />
      </Suspense>
    </div>
  );
}

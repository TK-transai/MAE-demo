import { useState, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, GripVertical } from 'lucide-react';
import PdfViewer from '../components/Review/PdfViewer';
import PageAlertSection from '../components/Review/PageAlertSection';
import CrossPageSummary from '../components/Review/CrossPageSummary';
import NavigationControls from '../components/Review/NavigationControls';
import { mockCases, mockAlerts, mockCrossPageAnalysis } from '../data/mockData';
import { Alert } from '../types';

export default function ReviewWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const caseData = mockCases.find(c => c.id === id);
  const initialAlerts = mockAlerts[id || ''] || [];
  const crossPageAnalysis = mockCrossPageAnalysis[id || ''];

  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [currentPage, setCurrentPage] = useState(1);
  const [highlightedAlertId, setHighlightedAlertId] = useState<string | null>(null);
  const [splitPosition, setSplitPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleAlertClick = useCallback((alertId: string) => {
    setHighlightedAlertId(alertId);
    const alert = alerts.find(a => a.id === alertId);
    if (alert) {
      setCurrentPage(alert.page);
    }
  }, [alerts]);

  const handleConfirm = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(a =>
      a.id === alertId ? { ...a, status: 'confirmed' as const } : a
    ));
  }, []);

  const handleReturn = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(a =>
      a.id === alertId ? { ...a, status: 'returned' as const, comment: '現場にて再確認をお願いします。' } : a
    ));
  }, []);

  const handleNeedsReview = useCallback((alertId: string) => {
    setAlerts(prev => prev.map(a =>
      a.id === alertId ? { ...a, status: 'needs_review' as const } : a
    ));
  }, []);

  const handleNextUnchecked = useCallback(() => {
    const pendingAlert = alerts.find(a => a.status === 'pending');
    if (pendingAlert) {
      setHighlightedAlertId(pendingAlert.id);
      setCurrentPage(pendingAlert.page);
    }
  }, [alerts]);

  const handleComplete = useCallback(() => {
    navigate(`/approval/${id}`);
  }, [navigate, id]);

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const newPosition = ((e.clientX - rect.left) / rect.width) * 100;
    setSplitPosition(Math.min(Math.max(newPosition, 30), 70));
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Group alerts by page
  const alertsByPage = useMemo(() => {
    const grouped = new Map<number, Alert[]>();
    for (const alert of alerts) {
      const pageAlerts = grouped.get(alert.page) || [];
      pageAlerts.push(alert);
      grouped.set(alert.page, pageAlerts);
    }
    // Sort alerts within each page: pending first, then by type
    for (const [page, pageAlerts] of grouped) {
      grouped.set(page, pageAlerts.sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        if (a.type === 'error' && b.type !== 'error') return -1;
        if (a.type !== 'error' && b.type === 'error') return 1;
        return 0;
      }));
    }
    return grouped;
  }, [alerts]);

  const sortedPages = useMemo(() => {
    return [...alertsByPage.keys()].sort((a, b) => a - b);
  }, [alertsByPage]);

  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500">案件が見つかりません</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-7rem)] flex flex-col -m-6">
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">{caseData.productName}</h1>
          <p className="text-sm text-gray-500">{caseData.lotNumber}</p>
        </div>
      </div>

      <NavigationControls
        alerts={alerts}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onNextUnchecked={handleNextUnchecked}
        onComplete={handleComplete}
      />

      <div
        className="flex-1 flex overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div style={{ width: `${splitPosition}%` }} className="h-full">
          <PdfViewer
            alerts={alerts}
            currentPage={currentPage}
            highlightedAlertId={highlightedAlertId}
            onAlertClick={handleAlertClick}
          />
        </div>

        <div
          onMouseDown={handleMouseDown}
          className={`w-2 bg-gray-200 hover:bg-gray-300 cursor-col-resize flex items-center justify-center ${
            isDragging ? 'bg-secondary' : ''
          }`}
        >
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>

        <div style={{ width: `${100 - splitPosition}%` }} className="h-full overflow-y-auto bg-gray-50 p-4">
          <h2 className="font-medium text-gray-700 mb-4">
            AI指摘リスト ({alerts.filter(a => a.status === 'pending').length}件 未確認)
          </h2>

          {sortedPages.map((page) => (
            <PageAlertSection
              key={page}
              page={page}
              alerts={alertsByPage.get(page) || []}
              highlightedAlertId={highlightedAlertId}
              onAlertClick={handleAlertClick}
              onConfirm={handleConfirm}
              onReturn={handleReturn}
              onNeedsReview={handleNeedsReview}
            />
          ))}

          {crossPageAnalysis && (
            <CrossPageSummary analysis={crossPageAnalysis} />
          )}
        </div>
      </div>
    </div>
  );
}

import { ChevronLeft, ChevronRight, SkipForward, CheckCircle } from 'lucide-react';
import { Alert } from '../../types';

interface NavigationControlsProps {
  alerts: Alert[];
  currentPage: number;
  onPageChange: (page: number) => void;
  onNextUnchecked: () => void;
  onComplete: () => void;
}

export default function NavigationControls({
  alerts,
  currentPage,
  onPageChange,
  onNextUnchecked,
  onComplete,
}: NavigationControlsProps) {
  const totalPages = 4;
  const confirmedCount = alerts.filter(a => a.status !== 'pending').length;
  const totalCount = alerts.length;
  const progress = totalCount > 0 ? (confirmedCount / totalCount) * 100 : 0;
  const pendingCount = alerts.filter(a => a.status === 'pending').length;

  const pagesWithAlerts = [...new Set(alerts.filter(a => a.status === 'pending').map(a => a.page))].sort((a, b) => a - b);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-gray-700">
              ページ {currentPage} / {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="h-6 w-px bg-gray-300"></div>

          {pagesWithAlerts.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">要確認ページ:</span>
              {pagesWithAlerts.map((page) => (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`w-7 h-7 rounded-full text-xs font-medium transition-colors ${
                    page === currentPage
                      ? 'bg-secondary text-white'
                      : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-40 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-success transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-sm text-gray-600">
              {confirmedCount} / {totalCount} 確認済み
            </span>
          </div>

          {pendingCount > 0 ? (
            <button
              onClick={onNextUnchecked}
              className="btn-secondary flex items-center gap-2"
            >
              <SkipForward className="w-4 h-4" />
              次をチェック
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="btn-primary flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              レビュー完了
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

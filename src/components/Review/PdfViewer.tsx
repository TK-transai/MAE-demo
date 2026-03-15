import { useRef, useEffect } from 'react';
import { Alert } from '../../types';

interface PdfViewerProps {
  alerts: Alert[];
  currentPage: number;
  highlightedAlertId: string | null;
  onAlertClick: (alertId: string) => void;
}

export default function PdfViewer({ alerts, currentPage, highlightedAlertId, onAlertClick }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    const pageElement = pageRefs.current[currentPage];
    if (pageElement && containerRef.current) {
      pageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentPage]);

  useEffect(() => {
    if (highlightedAlertId) {
      const alert = alerts.find(a => a.id === highlightedAlertId);
      if (alert) {
        const pageElement = pageRefs.current[alert.page];
        if (pageElement && containerRef.current) {
          pageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  }, [highlightedAlertId, alerts]);

  const pages = [1, 2, 3, 4];

  return (
    <div ref={containerRef} className="h-full overflow-y-auto bg-gray-100 p-4">
      <div className="space-y-6">
        {pages.map((pageNum) => {
          const pageAlerts = alerts.filter(a => a.page === pageNum);

          return (
            <div
              key={pageNum}
              ref={(el) => { pageRefs.current[pageNum] = el; }}
              className="relative"
            >
              <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <div className="bg-gray-200 px-4 py-2 text-sm text-gray-600 border-b">
                  ページ {pageNum} / 4
                </div>
                <div className="relative aspect-[1/1.414] bg-white">
                  <div className="absolute inset-4 border border-gray-200 rounded">
                    <div className="p-4">
                      <div className="h-4 bg-gray-100 rounded w-1/3 mb-4"></div>
                      <div className="space-y-2">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="h-3 bg-gray-50 rounded" style={{ width: `${70 + Math.random() * 30}%` }}></div>
                        ))}
                      </div>
                      <div className="mt-6 grid grid-cols-3 gap-4">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="h-8 bg-gray-50 rounded"></div>
                        ))}
                      </div>
                      <div className="mt-6 space-y-2">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="h-3 bg-gray-50 rounded" style={{ width: `${60 + Math.random() * 40}%` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {pageAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      onClick={() => onAlertClick(alert.id)}
                      className={`absolute cursor-pointer transition-all ${
                        highlightedAlertId === alert.id ? 'ring-4 ring-blue-400 z-10' : ''
                      } ${
                        alert.type === 'error'
                          ? 'border-2 border-error bg-red-100 bg-opacity-50'
                          : 'border-2 border-warning bg-amber-100 bg-opacity-50'
                      }`}
                      style={{
                        left: `${(alert.position.x / 600) * 100}%`,
                        top: `${(alert.position.y / 850) * 100}%`,
                        width: `${(alert.position.width / 600) * 100}%`,
                        height: `${(alert.position.height / 850) * 100}%`,
                      }}
                    >
                      <div
                        className={`absolute -top-6 left-0 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap ${
                          alert.type === 'error' ? 'bg-error' : 'bg-warning'
                        }`}
                      >
                        {alert.type === 'error' ? 'エラー' : '要確認'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

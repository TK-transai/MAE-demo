import { useState } from 'react';
import { ChevronDown, ChevronRight, AlertCircle, AlertTriangle } from 'lucide-react';
import { Alert } from '../../types';
import AlertCard from './AlertCard';

interface PageAlertSectionProps {
  page: number;
  alerts: Alert[];
  highlightedAlertId: string | null;
  onAlertClick: (alertId: string) => void;
  onConfirm: (alertId: string) => void;
  onReturn: (alertId: string) => void;
  onNeedsReview: (alertId: string) => void;
  defaultExpanded?: boolean;
}

export default function PageAlertSection({
  page,
  alerts,
  highlightedAlertId,
  onAlertClick,
  onConfirm,
  onReturn,
  onNeedsReview,
  defaultExpanded = true,
}: PageAlertSectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const criticalCount = alerts.filter(a => a.type === 'error').length;
  const warningCount = alerts.filter(a => a.type === 'warning').length;
  const pendingCount = alerts.filter(a => a.status === 'pending').length;

  return (
    <div className="mb-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 px-3 py-2.5 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
        )}

        <span className="text-sm font-medium text-gray-700">
          ページ {page}
        </span>

        <span className="text-xs text-gray-500">
          （{alerts.length}件{pendingCount > 0 ? `：未確認${pendingCount}件` : ''}）
        </span>

        <div className="flex items-center gap-1.5 ml-auto">
          {criticalCount > 0 && (
            <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 bg-red-100 text-error rounded">
              <AlertCircle className="w-3 h-3" />
              {criticalCount}
            </span>
          )}
          {warningCount > 0 && (
            <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 bg-amber-100 text-warning rounded">
              <AlertTriangle className="w-3 h-3" />
              {warningCount}
            </span>
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="mt-2 ml-3 space-y-2 border-l-2 border-gray-200 pl-3">
          {alerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              isHighlighted={highlightedAlertId === alert.id}
              onClick={() => onAlertClick(alert.id)}
              onConfirm={() => onConfirm(alert.id)}
              onReturn={() => onReturn(alert.id)}
              onNeedsReview={() => onNeedsReview(alert.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import { AlertCircle, AlertTriangle, Check, RotateCcw, Eye, MessageSquare } from 'lucide-react';
import { Alert } from '../../types';

interface AlertCardProps {
  alert: Alert;
  isHighlighted: boolean;
  onClick: () => void;
  onConfirm: () => void;
  onReturn: () => void;
  onNeedsReview: () => void;
}

export default function AlertCard({ alert, isHighlighted, onClick, onConfirm, onReturn, onNeedsReview }: AlertCardProps) {
  const isError = alert.type === 'error';
  const isPending = alert.status === 'pending';
  const isConfirmed = alert.status === 'confirmed';
  const isNeedsReview = alert.status === 'needs_review';
  const isReturned = alert.status === 'returned';

  return (
    <div
      onClick={onClick}
      className={`card p-4 cursor-pointer transition-all ${
        isHighlighted
          ? 'ring-2 ring-secondary shadow-lg'
          : 'hover:shadow-md'
      } ${
        isConfirmed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2 rounded-lg flex-shrink-0 ${
            isError ? 'bg-red-100' : 'bg-amber-100'
          }`}
        >
          {isError ? (
            <AlertCircle className="w-5 h-5 text-error" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-warning" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded ${
                isError ? 'bg-red-100 text-error' : 'bg-amber-100 text-warning'
              }`}
            >
              {isError ? '重要' : '要確認'}
            </span>
            <span className="text-xs text-gray-500">P.{alert.page}</span>
            {isConfirmed && (
              <span className="text-xs font-medium text-success flex items-center gap-1">
                <Check className="w-3 h-3" />
                解決済み
              </span>
            )}
            {isNeedsReview && (
              <span className="text-xs font-medium text-blue-600 flex items-center gap-1">
                <Eye className="w-3 h-3" />
                要確認
              </span>
            )}
            {isReturned && (
              <span className="text-xs font-medium text-warning flex items-center gap-1">
                <RotateCcw className="w-3 h-3" />
                差し戻し
              </span>
            )}
          </div>

          <p className="text-sm text-gray-700 leading-relaxed">{alert.message}</p>

          {alert.comment && (
            <div className="mt-2 flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
              <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5" />
              <p className="text-xs text-gray-600">{alert.comment}</p>
            </div>
          )}

          {isPending && (
            <div className="flex gap-2 mt-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onConfirm();
                }}
                className="flex-1 px-3 py-1.5 text-sm font-medium text-success bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center gap-1"
              >
                <Check className="w-4 h-4" />
                解決済み
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNeedsReview();
                }}
                className="flex-1 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
              >
                <Eye className="w-4 h-4" />
                要確認
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onReturn();
                }}
                className="flex-1 px-3 py-1.5 text-sm font-medium text-warning bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-4 h-4" />
                差し戻し
              </button>
            </div>
          )}

          {!isPending && (
            <div className="flex gap-2 mt-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onConfirm();
                }}
                className={`flex-1 px-2 py-1 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${
                  isConfirmed
                    ? 'text-white bg-success border border-success'
                    : 'text-success bg-green-50 border border-green-200 hover:bg-green-100'
                }`}
              >
                <Check className="w-3 h-3" />
                解決済み
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNeedsReview();
                }}
                className={`flex-1 px-2 py-1 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${
                  isNeedsReview
                    ? 'text-white bg-blue-600 border border-blue-600'
                    : 'text-blue-600 bg-blue-50 border border-blue-200 hover:bg-blue-100'
                }`}
              >
                <Eye className="w-3 h-3" />
                要確認
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onReturn();
                }}
                className={`flex-1 px-2 py-1 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${
                  isReturned
                    ? 'text-white bg-warning border border-warning'
                    : 'text-warning bg-amber-50 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                <RotateCcw className="w-3 h-3" />
                差し戻し
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

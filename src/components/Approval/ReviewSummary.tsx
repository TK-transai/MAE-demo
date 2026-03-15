import { AlertCircle, AlertTriangle, CheckCircle, Clock, User, RotateCcw } from 'lucide-react';
import { Alert } from '../../types';

interface ReviewSummaryProps {
  productName: string;
  lotNumber: string;
  reviewerName: string;
  alerts: Alert[];
  startTime: string;
  endTime: string;
}

export default function ReviewSummary({
  productName,
  lotNumber,
  reviewerName,
  alerts,
  startTime,
  endTime,
}: ReviewSummaryProps) {
  const errorCount = alerts.filter(a => a.type === 'error').length;
  const warningCount = alerts.filter(a => a.type === 'warning').length;
  const confirmedCount = alerts.filter(a => a.status === 'confirmed').length;
  const returnedCount = alerts.filter(a => a.status === 'returned').length;

  return (
    <div className="card p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-6">レビューサマリー</h2>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">製品名</p>
          <p className="font-medium text-gray-800">{productName}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">ロット番号</p>
          <p className="font-medium text-gray-800">{lotNumber}</p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6 mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-4">指摘内容</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-error" />
              <span className="text-sm text-gray-600">重要エラー</span>
            </div>
            <p className="text-2xl font-bold text-error">{errorCount}</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="text-sm text-gray-600">要確認</span>
            </div>
            <p className="text-2xl font-bold text-warning">{warningCount}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-success" />
              <span className="text-sm text-gray-600">確認済み</span>
            </div>
            <p className="text-2xl font-bold text-success">{confirmedCount}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <RotateCcw className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-600">差し戻し</span>
            </div>
            <p className="text-2xl font-bold text-orange-500">{returnedCount}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-sm font-medium text-gray-700 mb-4">レビュー情報</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">レビュー担当者</p>
              <p className="font-medium text-gray-800">{reviewerName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">レビュー開始日時</p>
              <p className="font-medium text-gray-800">{startTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">レビュー完了日時</p>
              <p className="font-medium text-gray-800">{endTime}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

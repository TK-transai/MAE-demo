import { useState } from 'react';
import { ChevronDown, ChevronRight, BarChart3, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import { CrossPageAnalysis } from '../../types';

interface CrossPageSummaryProps {
  analysis: CrossPageAnalysis;
}

export default function CrossPageSummary({ analysis }: CrossPageSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const statusIcon = (status: 'ok' | 'warning' | 'error') => {
    switch (status) {
      case 'ok':
        return <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-error flex-shrink-0" />;
    }
  };

  const statusBg = (status: 'ok' | 'warning' | 'error') => {
    switch (status) {
      case 'ok':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      case 'error':
        return 'bg-red-50 border-red-200';
    }
  };

  const { statistics } = analysis;

  return (
    <div className="mt-4 mb-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 px-3 py-2.5 bg-indigo-50 rounded-lg border border-indigo-200 hover:bg-indigo-100 transition-colors"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-indigo-500 flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-indigo-500 flex-shrink-0" />
        )}
        <BarChart3 className="w-4 h-4 text-indigo-600" />
        <span className="text-sm font-medium text-indigo-700">
          全ページ横断チェック結果
        </span>
      </button>

      {isExpanded && (
        <div className="mt-2 ml-3 border-l-2 border-indigo-200 pl-3 space-y-3">
          {/* 統計サマリー */}
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <h4 className="text-xs font-medium text-gray-500 mb-2">統計サマリー</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-between px-2 py-1.5 bg-gray-50 rounded">
                <span className="text-xs text-gray-600">総指摘数</span>
                <span className="text-sm font-bold text-gray-800">{statistics.totalAlerts}</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 bg-red-50 rounded">
                <span className="text-xs text-error">重要</span>
                <span className="text-sm font-bold text-error">{statistics.criticalCount}</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 bg-amber-50 rounded">
                <span className="text-xs text-warning">警告</span>
                <span className="text-sm font-bold text-warning">{statistics.warningCount}</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 bg-green-50 rounded">
                <span className="text-xs text-success">解決済み</span>
                <span className="text-sm font-bold text-success">{statistics.resolvedCount}</span>
              </div>
            </div>
          </div>

          {/* ページ間整合性チェック */}
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <h4 className="text-xs font-medium text-gray-500 mb-2">ページ間の整合性チェック</h4>
            <div className="space-y-2">
              {analysis.consistencyChecks.map((check, index) => (
                <div
                  key={index}
                  className={`p-2.5 rounded-lg border ${statusBg(check.status)}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {statusIcon(check.status)}
                    <span className="text-sm font-medium text-gray-800">{check.item}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed ml-6">
                    {check.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AI総合所見 */}
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <h4 className="text-xs font-medium text-gray-500 mb-2">AI総合所見</h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {analysis.overallAssessment}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

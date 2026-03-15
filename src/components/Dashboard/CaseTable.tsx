import { useNavigate } from 'react-router-dom';
import { AlertTriangle, AlertCircle, ChevronRight } from 'lucide-react';
import { Case, CaseStatus } from '../../types';

interface CaseTableProps {
  cases: Case[];
}

const statusLabels: Record<CaseStatus, string> = {
  pending: '未着手',
  in_progress: 'レビュー中',
  returned: '差し戻し',
  completed: '完了',
};

const statusClasses: Record<CaseStatus, string> = {
  pending: 'status-pending',
  in_progress: 'status-in-progress',
  returned: 'status-returned',
  completed: 'status-completed',
};

export default function CaseTable({ cases }: CaseTableProps) {
  const navigate = useNavigate();

  const handleRowClick = (caseItem: Case) => {
    if (caseItem.status === 'completed') {
      navigate(`/archive/${caseItem.id}`);
    } else {
      navigate(`/review/${caseItem.id}`);
    }
  };

  return (
    <div className="card overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ステータス
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              製品名 / ロット番号
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              製造日
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              完了日
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              担当者
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              AIアラート
            </th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {cases.map((caseItem) => (
            <tr
              key={caseItem.id}
              onClick={() => handleRowClick(caseItem)}
              className="hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`status-badge ${statusClasses[caseItem.status]}`}>
                  {statusLabels[caseItem.status]}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900">
                  {caseItem.productName}
                </div>
                <div className="text-sm text-gray-500">{caseItem.lotNumber}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {caseItem.manufacturingDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {caseItem.reviewCompletedDate || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {caseItem.reviewerName || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  {caseItem.alerts.critical > 0 && (
                    <div className="flex items-center gap-1 text-error">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">{caseItem.alerts.critical}</span>
                    </div>
                  )}
                  {caseItem.alerts.warning > 0 && (
                    <div className="flex items-center gap-1 text-warning">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm font-medium">{caseItem.alerts.warning}</span>
                    </div>
                  )}
                  {caseItem.alerts.critical === 0 && caseItem.alerts.warning === 0 && (
                    <span className="text-sm text-gray-400">なし</span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {cases.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          条件に一致する案件がありません
        </div>
      )}
    </div>
  );
}

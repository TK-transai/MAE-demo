import { useState, useMemo } from 'react';
import { FileText, AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import FilterPanel from '../components/Dashboard/FilterPanel';
import CaseTable from '../components/Dashboard/CaseTable';
import { mockCases } from '../data/mockData';
import { Case } from '../types';

interface Filters {
  productName: string;
  lotNumber: string;
  reviewerName: string;
  manufacturingDateFrom: string;
  manufacturingDateTo: string;
  completedDateFrom: string;
  completedDateTo: string;
}

const initialFilters: Filters = {
  productName: '',
  lotNumber: '',
  reviewerName: '',
  manufacturingDateFrom: '',
  manufacturingDateTo: '',
  completedDateFrom: '',
  completedDateTo: '',
};

export default function DashboardPage() {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
  };

  const filteredCases = useMemo(() => {
    return mockCases.filter((caseItem: Case) => {
      if (filters.productName && !caseItem.productName.includes(filters.productName)) {
        return false;
      }
      if (filters.lotNumber && !caseItem.lotNumber.includes(filters.lotNumber)) {
        return false;
      }
      if (filters.reviewerName && caseItem.reviewerName && !caseItem.reviewerName.includes(filters.reviewerName)) {
        return false;
      }
      if (filters.manufacturingDateFrom && caseItem.manufacturingDate < filters.manufacturingDateFrom) {
        return false;
      }
      if (filters.manufacturingDateTo && caseItem.manufacturingDate > filters.manufacturingDateTo) {
        return false;
      }
      if (filters.completedDateFrom && caseItem.reviewCompletedDate && caseItem.reviewCompletedDate < filters.completedDateFrom) {
        return false;
      }
      if (filters.completedDateTo && caseItem.reviewCompletedDate && caseItem.reviewCompletedDate > filters.completedDateTo) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const stats = useMemo(() => {
    const totalCritical = mockCases.reduce((sum, c) => sum + c.alerts.critical, 0);
    const totalWarning = mockCases.reduce((sum, c) => sum + c.alerts.warning, 0);
    const completedCount = mockCases.filter((c) => c.status === 'completed').length;
    const inProgressCount = mockCases.filter((c) => c.status === 'in_progress' || c.status === 'returned').length;

    return { totalCritical, totalWarning, completedCount, inProgressCount, total: mockCases.length };
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">レビュー管理ダッシュボード</h1>
        <p className="text-gray-600 mt-1">製造記録のレビュー状況を一覧で確認できます</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-gray-500">総案件数</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-error" />
            </div>
            <div>
              <p className="text-sm text-gray-500">重要アラート</p>
              <p className="text-2xl font-bold text-error">{stats.totalCritical}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-gray-500">要確認項目</p>
              <p className="text-2xl font-bold text-warning">{stats.totalWarning}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-gray-500">レビュー完了</p>
              <p className="text-2xl font-bold text-success">{stats.completedCount}</p>
            </div>
          </div>
        </div>
      </div>

      <FilterPanel
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      <CaseTable cases={filteredCases} />
    </div>
  );
}

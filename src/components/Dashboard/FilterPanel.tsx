import { Search, Filter, X } from 'lucide-react';

interface FilterPanelProps {
  filters: {
    productName: string;
    lotNumber: string;
    reviewerName: string;
    manufacturingDateFrom: string;
    manufacturingDateTo: string;
    completedDateFrom: string;
    completedDateTo: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({ filters, onFilterChange, onClearFilters }: FilterPanelProps) {
  const hasFilters = Object.values(filters).some(v => v !== '');

  return (
    <div className="card p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-gray-700">
          <Filter className="w-5 h-5" />
          <h2 className="font-medium">フィルター</h2>
        </div>
        {hasFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
            クリア
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">製品名</label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              className="input-field pl-9"
              placeholder="製品名で検索"
              value={filters.productName}
              onChange={(e) => onFilterChange('productName', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">ロット番号</label>
          <input
            type="text"
            className="input-field"
            placeholder="LOT-XXXX-XXX"
            value={filters.lotNumber}
            onChange={(e) => onFilterChange('lotNumber', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">担当者名</label>
          <input
            type="text"
            className="input-field"
            placeholder="担当者名"
            value={filters.reviewerName}
            onChange={(e) => onFilterChange('reviewerName', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">製造日（開始）</label>
          <input
            type="date"
            className="input-field"
            value={filters.manufacturingDateFrom}
            onChange={(e) => onFilterChange('manufacturingDateFrom', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">製造日（終了）</label>
          <input
            type="date"
            className="input-field"
            value={filters.manufacturingDateTo}
            onChange={(e) => onFilterChange('manufacturingDateTo', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">完了日（開始）</label>
          <input
            type="date"
            className="input-field"
            value={filters.completedDateFrom}
            onChange={(e) => onFilterChange('completedDateFrom', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">完了日（終了）</label>
          <input
            type="date"
            className="input-field"
            value={filters.completedDateTo}
            onChange={(e) => onFilterChange('completedDateTo', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

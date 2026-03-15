import { ExtractedData } from '../../types';

interface DataTableProps {
  data: ExtractedData[];
}

export default function DataTable({ data }: DataTableProps) {
  if (data.length === 0) {
    return (
      <div className="card p-8 text-center text-gray-500">
        構造化データがありません
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              パラメータ
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              値
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              単位
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ページ
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((item, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-800">
                {item.parameter}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {item.value}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {item.unit}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                P.{item.page}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

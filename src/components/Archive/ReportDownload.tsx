import { FileDown, FileText, FileSpreadsheet, FileLock } from 'lucide-react';

interface ReportDownloadProps {
  productName: string;
  lotNumber: string;
}

export default function ReportDownload({ productName, lotNumber }: ReportDownloadProps) {
  const handleDownload = (type: string) => {
    const blob = new Blob([`${type} Report\n\nProduct: ${productName}\nLot: ${lotNumber}\n\nThis is a demo report file.`], {
      type: 'text/plain',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lotNumber}_${type.toLowerCase()}_report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-medium text-gray-800 mb-4">レポート出力</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => handleDownload('Summary')}
          className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
        >
          <div className="p-2 bg-red-100 rounded-lg">
            <FileText className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="font-medium text-gray-800">サマリーレポート</p>
            <p className="text-sm text-gray-500">レビュー結果の概要 (PDF)</p>
          </div>
          <FileDown className="w-5 h-5 text-gray-400 ml-auto" />
        </button>

        <button
          onClick={() => handleDownload('Detailed')}
          className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
        >
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-gray-800">詳細レポート</p>
            <p className="text-sm text-gray-500">全指摘事項と対応履歴 (PDF)</p>
          </div>
          <FileDown className="w-5 h-5 text-gray-400 ml-auto" />
        </button>

        <button
          onClick={() => handleDownload('Data')}
          className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
        >
          <div className="p-2 bg-green-100 rounded-lg">
            <FileSpreadsheet className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="font-medium text-gray-800">構造化データ</p>
            <p className="text-sm text-gray-500">抽出データ一覧 (CSV)</p>
          </div>
          <FileDown className="w-5 h-5 text-gray-400 ml-auto" />
        </button>

        <button
          onClick={() => handleDownload('Audit')}
          className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
        >
          <div className="p-2 bg-purple-100 rounded-lg">
            <FileLock className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="font-medium text-gray-800">監査ログ</p>
            <p className="text-sm text-gray-500">操作履歴と署名情報 (PDF)</p>
          </div>
          <FileDown className="w-5 h-5 text-gray-400 ml-auto" />
        </button>
      </div>
    </div>
  );
}

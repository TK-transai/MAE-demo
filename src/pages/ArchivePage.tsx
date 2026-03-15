import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Calendar, User, AlertCircle, AlertTriangle, MessageSquare, CheckCircle } from 'lucide-react';
import DataTable from '../components/Archive/DataTable';
import ReportDownload from '../components/Archive/ReportDownload';
import { mockCases, mockAlerts, mockExtractedData, mockComments } from '../data/mockData';

export default function ArchivePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'data' | 'alerts' | 'comments'>('data');
  const [searchTerm, setSearchTerm] = useState('');

  const completedCases = useMemo(() =>
    mockCases.filter(c => c.status === 'completed'),
    []
  );

  const selectedCaseId = id || (completedCases.length > 0 ? completedCases[0].id : null);
  const caseData = mockCases.find(c => c.id === selectedCaseId);
  const alerts = mockAlerts[selectedCaseId || ''] || [];
  const extractedData = mockExtractedData[selectedCaseId || ''] || [];
  const comments = mockComments[selectedCaseId || ''] || [];

  const filteredData = useMemo(() => {
    if (!searchTerm) return extractedData;
    return extractedData.filter(d =>
      d.parameter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.value.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [extractedData, searchTerm]);

  if (!caseData) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-gray-500 mb-4">完了した案件がありません</p>
        <button onClick={() => navigate('/')} className="btn-secondary">
          ダッシュボードに戻る
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">アーカイブ</h1>
          <p className="text-gray-600">完了したレビューの詳細を確認できます</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card p-4">
            <h3 className="font-medium text-gray-700 mb-3">完了案件</h3>
            <div className="space-y-2">
              {completedCases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => navigate(`/archive/${c.id}`)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    c.id === selectedCaseId
                      ? 'bg-secondary text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <p className={`font-medium text-sm ${c.id === selectedCaseId ? 'text-white' : 'text-gray-800'}`}>
                    {c.productName}
                  </p>
                  <p className={`text-xs ${c.id === selectedCaseId ? 'text-blue-100' : 'text-gray-500'}`}>
                    {c.lotNumber}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{caseData.productName}</h2>
                <p className="text-gray-500">{caseData.lotNumber}</p>
              </div>
              <span className="status-badge status-completed flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                完了
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">製造日</p>
                  <p className="font-medium">{caseData.manufacturingDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">完了日</p>
                  <p className="font-medium">{caseData.reviewCompletedDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">担当者</p>
                  <p className="font-medium">{caseData.reviewerName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">アラート</p>
                  <p className="font-medium">
                    {caseData.alerts.critical + caseData.alerts.warning}件
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('data')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'data'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              構造化データ
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'alerts'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              AI指摘履歴
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'comments'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              担当者コメント
            </button>
          </div>

          {activeTab === 'data' && (
            <div>
              <div className="mb-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="パラメータや値で検索..."
                    className="input-field pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <DataTable data={filteredData} />
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="card p-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${alert.type === 'error' ? 'bg-red-100' : 'bg-amber-100'}`}>
                      {alert.type === 'error' ? (
                        <AlertCircle className="w-5 h-5 text-error" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-warning" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          alert.type === 'error' ? 'bg-red-100 text-error' : 'bg-amber-100 text-warning'
                        }`}>
                          {alert.type === 'error' ? '重要' : '要確認'}
                        </span>
                        <span className="text-xs text-gray-500">P.{alert.page}</span>
                        <span className={`text-xs font-medium ${
                          alert.status === 'confirmed' ? 'text-success' : 'text-warning'
                        }`}>
                          {alert.status === 'confirmed' ? '確認済み' : '差し戻し'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{alert.message}</p>
                      {alert.comment && (
                        <p className="text-xs text-gray-500 mt-2 p-2 bg-gray-50 rounded">
                          {alert.comment}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {alerts.length === 0 && (
                <div className="card p-8 text-center text-gray-500">
                  AI指摘履歴がありません
                </div>
              )}
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="space-y-3">
              {comments.map((comment) => (
                <div key={comment.id} className="card p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-800">{comment.author}</span>
                        <span className="text-xs text-gray-500">{comment.createdAt}</span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              {comments.length === 0 && (
                <div className="card p-8 text-center text-gray-500">
                  担当者コメントがありません
                </div>
              )}
            </div>
          )}

          <ReportDownload productName={caseData.productName} lotNumber={caseData.lotNumber} />
        </div>
      </div>
    </div>
  );
}

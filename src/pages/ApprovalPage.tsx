import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, PenTool, CheckCircle, Sparkles } from 'lucide-react';
import ReviewSummary from '../components/Approval/ReviewSummary';
import ReviewCompleteActions from '../components/Review/ReviewCompleteActions';
import { mockCases, mockAlerts } from '../data/mockData';

export default function ApprovalPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isApproved, setIsApproved] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [notificationSent, setNotificationSent] = useState(false);

  const caseData = mockCases.find(c => c.id === id);
  const alerts = mockAlerts[id || ''] || [];

  const handleApprove = useCallback(() => {
    setIsApproving(true);
    setTimeout(() => {
      setIsApproving(false);
      setIsApproved(true);
    }, 2000);
  }, []);

  const handleGoToDashboard = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleReturnToProduction = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleCompleteReport = useCallback(() => {
    handleApprove();
  }, [handleApprove]);

  const handleSendRequest = useCallback((_recipient: string) => {
    setNotificationSent(true);
    setTimeout(() => setNotificationSent(false), 3000);
  }, []);

  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500">案件が見つかりません</p>
      </div>
    );
  }

  if (isApproved) {
    return (
      <div className="max-w-lg mx-auto mt-16">
        <div className="card p-8 text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 bg-success rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-success animate-ping opacity-20"></div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">承認が完了しました</h2>
          <p className="text-gray-600 mb-6">
            レビュー結果が正常に保存されました。<br />
            アーカイブから詳細を確認できます。
          </p>

          <div className="space-y-3">
            <button
              onClick={() => navigate(`/archive/${id}`)}
              className="btn-secondary w-full"
            >
              アーカイブを確認
            </button>
            <button
              onClick={handleGoToDashboard}
              className="btn-outline w-full"
            >
              ダッシュボードに戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(`/review/${id}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">最終承認</h1>
          <p className="text-gray-600">レビュー内容を確認し、電子署名で承認してください</p>
        </div>
      </div>

      <ReviewSummary
        productName={caseData.productName}
        lotNumber={caseData.lotNumber}
        reviewerName={caseData.reviewerName || '山田太郎'}
        alerts={alerts}
        startTime="2024-01-15 09:30"
        endTime="2024-01-15 14:45"
      />

      {/* 通知送信完了メッセージ */}
      {notificationSent && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          確認依頼を送信しました。
        </div>
      )}

      {/* レビュー完了アクション */}
      <div className="mt-6">
        <ReviewCompleteActions
          onReturn={handleReturnToProduction}
          onComplete={handleCompleteReport}
          onSendRequest={handleSendRequest}
        />
      </div>

      <div className="mt-6 card p-6">
        <div className="flex items-start gap-3 mb-6">
          <Shield className="w-6 h-6 text-secondary mt-0.5" />
          <div>
            <h3 className="font-medium text-gray-800">セキュリティ通知</h3>
            <p className="text-sm text-gray-600 mt-1">
              この承認操作は監査ログに記録されます。電子署名はGMP規制要件に準拠しており、
              法的な効力を持ちます。承認後の変更には管理者権限が必要です。
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-600 mb-4">
            上記の内容を確認し、製造記録レビューを承認します。
          </p>

          <button
            onClick={handleApprove}
            disabled={isApproving}
            className="w-full bg-secondary hover:bg-secondary-dark text-white py-4 rounded-lg font-medium text-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-70"
          >
            {isApproving ? (
              <>
                <Sparkles className="w-6 h-6 animate-pulse" />
                承認処理中...
              </>
            ) : (
              <>
                <PenTool className="w-6 h-6" />
                電子署名で承認
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

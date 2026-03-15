import { useState } from 'react';
import { RotateCcw, CheckCircle, Send, X, Users } from 'lucide-react';

interface ReviewCompleteActionsProps {
  onReturn: () => void;
  onComplete: () => void;
  onSendRequest: (recipient: string) => void;
}

export default function ReviewCompleteActions({
  onReturn,
  onComplete,
  onSendRequest,
}: ReviewCompleteActionsProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [isSending, setIsSending] = useState(false);

  const recipients = [
    { id: 'manager', name: '田中部長', role: '品質管理部 部長' },
    { id: 'qa-team', name: '品質保証チーム', role: '品質保証部' },
    { id: 'production', name: '製造課長 木村', role: '製造部 課長' },
  ];

  const handleSendRequest = () => {
    if (!selectedRecipient) return;
    setIsSending(true);
    setTimeout(() => {
      onSendRequest(selectedRecipient);
      setIsSending(false);
      setShowModal(false);
      setSelectedRecipient('');
    }, 1000);
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-800 mb-4">レビュー完了アクション</h3>
        <div className="space-y-3">
          <button
            onClick={onReturn}
            className="w-full flex items-center gap-3 px-4 py-3 text-left border border-amber-200 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
          >
            <RotateCcw className="w-5 h-5 text-amber-600" />
            <div>
              <span className="text-sm font-medium text-amber-800">差し戻し</span>
              <p className="text-xs text-amber-600 mt-0.5">前の工程に返して再確認を依頼します</p>
            </div>
          </button>

          <button
            onClick={onComplete}
            className="w-full flex items-center gap-3 px-4 py-3 text-left border border-green-200 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <span className="text-sm font-medium text-green-800">完了報告</span>
              <p className="text-xs text-green-600 mt-0.5">レビュー完了を記録します</p>
            </div>
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="w-full flex items-center gap-3 px-4 py-3 text-left border border-blue-200 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Send className="w-5 h-5 text-blue-600" />
            <div>
              <span className="text-sm font-medium text-blue-800">確認依頼を送信</span>
              <p className="text-xs text-blue-600 mt-0.5">上司や次の部署に通知を送ります</p>
            </div>
          </button>
        </div>
      </div>

      {/* 確認依頼モーダル */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-800">確認依頼の送信</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              確認依頼を送信する宛先を選択してください。
            </p>

            <div className="space-y-2 mb-6">
              {recipients.map((r) => (
                <label
                  key={r.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedRecipient === r.id
                      ? 'border-secondary bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="recipient"
                    value={r.id}
                    checked={selectedRecipient === r.id}
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="text-secondary"
                  />
                  <Users className="w-4 h-4 text-gray-400" />
                  <div>
                    <span className="text-sm font-medium text-gray-800">{r.name}</span>
                    <p className="text-xs text-gray-500">{r.role}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleSendRequest}
                disabled={!selectedRecipient || isSending}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-secondary rounded-lg hover:bg-secondary-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSending ? (
                  '送信中...'
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    送信
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

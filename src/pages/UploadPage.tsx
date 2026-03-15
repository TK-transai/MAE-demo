import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Shield, Clock, FileCheck } from 'lucide-react';
import DropZone from '../components/Upload/DropZone';
import AgentMonitor from '../components/Upload/AgentMonitor';

export default function UploadPage() {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = useCallback(() => {
    setIsAnalyzing(true);
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    navigate('/review/1');
  }, [navigate]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">製造記録アップロード</h1>
        <p className="text-gray-600 mt-1">
          製造記録PDFをアップロードして、AIによる自動解析を開始します
        </p>
      </div>

      {!isAnalyzing && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="card p-4 flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">セキュア通信</h3>
              <p className="text-sm text-gray-500">VPN経由で暗号化転送</p>
            </div>
          </div>
          <div className="card p-4 flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Clock className="w-5 h-5 text-success" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">高速解析</h3>
              <p className="text-sm text-gray-500">数分で解析完了</p>
            </div>
          </div>
          <div className="card p-4 flex items-start gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileCheck className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-800">GMP準拠</h3>
              <p className="text-sm text-gray-500">業界標準に対応</p>
            </div>
          </div>
        </div>
      )}

      {isAnalyzing ? (
        <AgentMonitor onComplete={handleAnalysisComplete} />
      ) : (
        <DropZone onFileSelect={handleFileSelect} />
      )}

      {!isAnalyzing && (
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Upload className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-800">アップロードについて</h4>
                <p className="text-sm text-amber-700 mt-1">
                  アップロードされたファイルは、GMP基準に準拠したセキュアな環境で処理されます。
                  解析完了後、自動的にレビュー画面に遷移します。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

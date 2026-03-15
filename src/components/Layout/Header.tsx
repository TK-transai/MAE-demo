import { FileSearch, Bell, User, Shield } from 'lucide-react';
import { mockReviewRound } from '../../data/mockData';

export default function Header() {
  const reviewRound = mockReviewRound;

  return (
    <header className="bg-primary text-white h-16 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center gap-3">
        <FileSearch className="w-8 h-8" />
        <h1 className="text-xl font-bold">Review Agent</h1>
        <span className="text-sm text-gray-300 ml-2">製造記録レビューAI</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-light rounded-lg">
          <Shield className="w-4 h-4 text-secondary" />
          <span className="text-xs font-medium">
            第{reviewRound.round}次チェック
          </span>
          <span className="text-xs text-gray-300">
            / 全{reviewRound.totalRounds}回
          </span>
        </div>

        <button className="relative p-2 hover:bg-primary-light rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 pl-4 border-l border-primary-light">
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm">{reviewRound.reviewerName}</span>
            <span className="text-xs text-gray-400">{reviewRound.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

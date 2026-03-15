import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Upload, ClipboardCheck, Archive } from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'ダッシュボード' },
  { to: '/upload', icon: Upload, label: '記録アップロード' },
  { to: '/archive', icon: Archive, label: 'アーカイブ' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)]">
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-secondary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 mt-8 mx-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center gap-2 text-secondary mb-2">
          <ClipboardCheck className="w-5 h-5" />
          <span className="font-medium text-sm">クイックアクション</span>
        </div>
        <p className="text-xs text-gray-600">
          新しい製造記録をアップロードして、AIによる自動レビューを開始しましょう。
        </p>
      </div>
    </aside>
  );
}

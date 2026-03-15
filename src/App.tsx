import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';
import ReviewWorkspacePage from './pages/ReviewWorkspacePage';
import ApprovalPage from './pages/ApprovalPage';
import ArchivePage from './pages/ArchivePage';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/review/:id" element={<ReviewWorkspacePage />} />
            <Route path="/approval/:id" element={<ApprovalPage />} />
            <Route path="/archive/:id?" element={<ArchivePage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

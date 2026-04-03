import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import TopHeader from '../components/TopHeader';
import CommandPalette from '../components/CommandPalette';
import { Loader2 } from 'lucide-react';
import useStore from '../store/useStore';

export default function AppLayout() {
  const initTheme = useStore((s) => s.initTheme);
  const fetchTransactions = useStore((s) => s.fetchTransactions);
  const isLoading = useStore((s) => s.isLoading);

  useEffect(() => {
    initTheme();
    fetchTransactions();
  }, [initTheme, fetchTransactions]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] dark:bg-[#0a0a0f]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center shadow-glow">
              <span className="text-white font-extrabold text-xl">F</span>
            </div>
            <Loader2 size={56} className="absolute inset-0 text-brand-400/40 animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-gray-900 dark:text-white">FinDash</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <CommandPalette />
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader />
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

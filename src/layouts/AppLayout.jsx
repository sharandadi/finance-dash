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
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={40} className="text-brand-600 animate-spin" />
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 animate-pulse">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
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

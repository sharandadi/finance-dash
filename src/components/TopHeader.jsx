import { useLocation } from 'react-router-dom';
import { User } from 'lucide-react';
import useStore from '../store/useStore';

const PAGE_TITLES = {
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
};

export default function TopHeader() {
  const location = useLocation();
  const { role, setRole } = useStore();
  const title = PAGE_TITLES[location.pathname] || 'Dashboard';

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 lg:px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      {/* Page Title */}
      <h1 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h1>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Role Switcher */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-1 py-1">
          <button
            onClick={() => setRole('viewer')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              role === 'viewer'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
              role === 'admin'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Role Badge */}
        <span className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
          role === 'admin'
            ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
        }`}>
          {role === 'admin' ? '🔑 Admin' : '👁 Viewer'}
        </span>

        {/* Avatar */}
        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white ring-2 ring-transparent hover:ring-brand-300 transition-all duration-200 shrink-0">
          <User size={16} />
        </button>
      </div>
    </header>
  );
}

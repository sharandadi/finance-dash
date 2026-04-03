import { useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';

const PAGE_TITLES = {
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
};

const PAGE_SUBTITLES = {
  '/': 'Your financial snapshot at a glance',
  '/transactions': 'Manage and track all your transactions',
  '/insights': 'Analytics and spending patterns',
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function TopHeader() {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'Dashboard';
  const subtitle = PAGE_SUBTITLES[location.pathname] || '';

  return (
    <header className="w-full px-4 lg:px-6 py-4 bg-transparent">
      <div className="flex items-center justify-between">
        
        {/* Left Side: Dynamic Page Titles */}
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-500 mb-0.5">
            {getGreeting()} 👋
          </p>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">{title}</h1>
          {subtitle && <p className="text-xs text-gray-400 dark:text-gray-600 mt-0.5 hidden sm:block">{subtitle}</p>}
        </div>

        {/* Right Side: Just Search */}
        <div className="flex items-center justify-end shrink-0">
          <button
            onClick={() => {
              window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60 text-gray-500 dark:text-gray-400 text-xs hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition-all duration-200 backdrop-blur-sm group"
          >
            <Search size={14} className="group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline-block ml-4 px-1.5 py-0.5 text-[10px] font-medium bg-white dark:bg-gray-700 rounded border border-gray-300/60 dark:border-gray-600 text-gray-400">⌘K</kbd>
          </button>
        </div>

      </div>
    </header>
  );
}

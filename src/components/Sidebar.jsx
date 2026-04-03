import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import useStore from '../store/useStore';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar() {
  const { role, setRole, theme, toggleTheme } = useStore();

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-white/60 dark:bg-[#0a0a0f]/80 backdrop-blur-xl border-r border-gray-200/40 dark:border-gray-800/40 z-50">
        
        {/* Top: Logo */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
              <span className="text-white font-extrabold text-sm">F</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              Fin<span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">Dash</span>
            </span>
          </div>
        </div>

        {/* Middle: Navigation */}
        <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="px-2 mb-3 text-xs font-semibold text-gray-500 dark:text-gray-400 tracking-wider">MENU</p>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="group relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="sidebarActiveTab"
                      className="absolute inset-0 bg-white dark:bg-brand-900/20 border border-gray-200/50 dark:border-brand-500/20 rounded-xl shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <div className={clsx(
                    "relative z-10 flex items-center gap-3",
                    isActive ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                  )}>
                    <Icon size={18} className={isActive ? "text-brand-500" : ""} />
                    <span>{label}</span>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Bottom: Settings & Profile */}
        <div className="p-4 border-t border-gray-200/40 dark:border-gray-800/40 space-y-3">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
              <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
          </button>

          {/* Role Switcher */}
          <div className="flex p-1 bg-gray-100 dark:bg-gray-800/80 rounded-xl">
             <button
                onClick={() => setRole('viewer')}
                className={clsx(
                  'flex-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300',
                  role === 'viewer'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                )}
              >
                Viewer
              </button>
              <button
                onClick={() => setRole('admin')}
                className={clsx(
                  'flex-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300',
                  role === 'admin'
                    ? 'text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                )}
                style={role === 'admin' ? {
                  background: 'linear-gradient(135deg, #06b6d4, #d946ef)',
                } : {}}
              >
                Admin
              </button>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 p-2 mt-2">
            <button className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-accent-500 text-white text-sm font-bold shrink-0">
              S
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white dark:border-gray-900" />
            </button>
            <div className="flex flex-col flex-1 overflow-hidden">
               <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">Sharan Dadi</span>
               <span className="text-xs text-gray-500 dark:text-gray-400 truncate">Pro Plan</span>
            </div>
          </div>
        </div>

      </aside>

      {/* Mobile Bottom Navigation — Glassmorphic */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex bg-white/80 dark:bg-[#0a0a0f]/90 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50 pb-safe">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              clsx(
                'flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors relative',
                isActive
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-gray-500 dark:text-gray-400'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveTab"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                  />
                )}
                <Icon size={20} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
        {/* Mobile secondary actions could go here, but omitted for simplicity to focus on main nav */}
      </nav>
    </>
  );
}

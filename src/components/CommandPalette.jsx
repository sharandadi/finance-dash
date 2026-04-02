import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Command, Search, Moon, Sun, ArrowLeftRight, LayoutDashboard, Lightbulb, Settings2, ShieldCheck, Shield } from 'lucide-react';
import useStore from '../store/useStore';
import clsx from 'clsx';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  
  const navigate = useNavigate();
  const { theme, toggleTheme, role, setRole } = useStore();

  // Close when pressing Esc, open with Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      // Small delay to allow element to render before focusing
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Define static commands
  const commands = [
    { id: 'go_overview', title: 'Go to Overview', icon: LayoutDashboard, action: () => navigate('/') },
    { id: 'go_transactions', title: 'Go to Transactions', icon: ArrowLeftRight, action: () => navigate('/transactions') },
    { id: 'go_insights', title: 'Go to Insights', icon: Lightbulb, action: () => navigate('/insights') },
    { id: 'toggle_theme', title: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode', icon: theme === 'dark' ? Sun : Moon, action: toggleTheme },
    { id: 'toggle_role', title: role === 'admin' ? 'Switch to Viewer Role' : 'Switch to Admin Role', icon: role === 'admin' ? Shield : ShieldCheck, action: () => setRole(role === 'admin' ? 'viewer' : 'admin') }
  ];

  // Filter commands
  const filteredCommands = commands.filter((cmd) => 
    cmd.title.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard navigation inside palette
  useEffect(() => {
    const handleNav = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      }
      if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleNav);
    return () => window.removeEventListener('keydown', handleNav);
  }, [isOpen, filteredCommands, selectedIndex]);

  // Use a portal so it breaks out of any local stacking contexts
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 font-sans">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col"
          >
            {/* Search Input Area */}
            <div className="flex items-center px-4 border-b border-gray-100 dark:border-gray-800">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                ref={inputRef}
                className="w-full bg-transparent border-0 px-4 py-4 text-base text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-0"
                placeholder="Type a command or search..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
              />
              <div className="hidden sm:flex items-center gap-1">
                <kbd className="px-2 py-1 text-xs font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 rounded">ESC</kbd>
              </div>
            </div>

            {/* Results Area */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                  No commands found for "{query}"
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredCommands.map((cmd, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={cmd.id}
                        className={clsx(
                          'w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm transition-colors text-left',
                          isSelected 
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        )}
                        onClick={() => {
                          cmd.action();
                          setIsOpen(false);
                        }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                      >
                        <div className="flex items-center gap-3">
                          <cmd.icon className={clsx('w-4 h-4', isSelected ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400')} />
                          <span className="font-medium">{cmd.title}</span>
                        </div>
                        {isSelected && (
                          <span className="text-xs text-brand-600 dark:text-brand-400 font-medium">Enter</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            
            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1"><kbd className="bg-gray-200 dark:bg-gray-700 px-1 rounded">↑</kbd><kbd className="bg-gray-200 dark:bg-gray-700 px-1 rounded">↓</kbd> to navigate</span>
                <span className="flex items-center gap-1"><kbd className="bg-gray-200 dark:bg-gray-700 px-1 rounded">↵</kbd> to select</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import clsx from 'clsx';

export default function RecentTransactions() {
  const transactions = useStore((s) => s.transactions);
  const navigate = useNavigate();

  const recent = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);

  const CATEGORY_DOTS = {
    Housing: 'bg-violet-500',
    Food: 'bg-amber-500',
    Transport: 'bg-blue-500',
    Health: 'bg-emerald-500',
    Utilities: 'bg-cyan-500',
    Entertainment: 'bg-pink-500',
    Salary: 'bg-indigo-500',
    Freelance: 'bg-teal-500',
    Other: 'bg-gray-400',
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
        <motion.button
          onClick={() => navigate('/transactions')}
          className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
          whileTap={{ scale: 0.95 }}
        >
          View All →
        </motion.button>
      </div>

      {recent.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center">No transactions yet.</p>
      ) : (
        <div className="space-y-1">
          {recent.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.25 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
            >
              {/* Icon */}
              <div className={clsx(
                'flex items-center justify-center w-9 h-9 rounded-xl shrink-0',
                tx.type === 'income'
                  ? 'bg-emerald-50 dark:bg-emerald-900/20'
                  : 'bg-rose-50 dark:bg-rose-900/20'
              )}>
                {tx.type === 'income'
                  ? <ArrowUpRight size={16} className="text-emerald-600 dark:text-emerald-400" />
                  : <ArrowDownRight size={16} className="text-rose-600 dark:text-rose-400" />}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{tx.description}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={clsx('w-1.5 h-1.5 rounded-full', CATEGORY_DOTS[tx.category] || CATEGORY_DOTS.Other)} />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {tx.category} · {format(parseISO(tx.date), 'MMM d')}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <span className={clsx(
                'text-sm font-bold whitespace-nowrap',
                tx.type === 'income'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              )}>
                {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

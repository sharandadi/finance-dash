import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Monitor, Home, Zap } from 'lucide-react';
import useStore from '../store/useStore';
import clsx from 'clsx';

const GOALS = [
  { category: 'Payroll', limit: 20000, icon: Users, color: '#8b5cf6', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  { category: 'Software', limit: 5000, icon: Monitor, color: '#06b6d4', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
  { category: 'Marketing', limit: 4000, icon: Target, color: '#3b82f6', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { category: 'Office', limit: 6000, icon: Home, color: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-900/20' },
];

export default function GoalTracker() {
  const transactions = useStore((s) => s.transactions);

  const goals = useMemo(() => {
    const catTotals = {};
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        catTotals[tx.category] = (catTotals[tx.category] || 0) + tx.amount;
      });

    // Divide by number of months for monthly average
    const months = new Set(transactions.map((tx) => tx.date.slice(0, 7)));
    const numMonths = Math.max(months.size, 1);

    return GOALS.map((g) => {
      const totalSpent = catTotals[g.category] || 0;
      const monthlyAvg = totalSpent / numMonths;
      const pct = Math.min((monthlyAvg / g.limit) * 100, 100);
      const over = monthlyAvg > g.limit;
      return { ...g, spent: Math.round(monthlyAvg), pct, over };
    });
  }, [transactions]);

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Target size={18} className="text-brand-600 dark:text-brand-400" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">OpEx Budgets</h2>
      </div>

      <div className="space-y-4">
        {goals.map((goal, i) => (
          <motion.div
            key={goal.category}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center', goal.bg)}>
                  <goal.icon size={14} style={{ color: goal.color }} />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{goal.category}</span>
              </div>
              <span className={clsx(
                'text-xs font-semibold',
                goal.over
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-gray-500 dark:text-gray-400'
              )}>
                {fmt(goal.spent)} / {fmt(goal.limit)}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <motion.div
                className={clsx(
                  'h-full rounded-full',
                  goal.over ? 'bg-rose-500' : ''
                )}
                style={{ backgroundColor: goal.over ? undefined : goal.color }}
                initial={{ width: 0 }}
                animate={{ width: `${goal.pct}%` }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

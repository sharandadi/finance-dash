import { useMemo } from 'react';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import clsx from 'clsx';

export default function BudgetGauge() {
  const transactions = useStore((s) => s.transactions);

  const { spent, income, percentage, status } = useMemo(() => {
    let income = 0;
    let spent = 0;
    transactions.forEach((tx) => {
      if (tx.type === 'income') income += tx.amount;
      else spent += tx.amount;
    });
    const percentage = income > 0 ? Math.min((spent / income) * 100, 100) : 0;

    let status = 'healthy';
    if (percentage > 85) status = 'danger';
    else if (percentage > 65) status = 'warning';

    return { spent, income, percentage, status };
  }, [transactions]);

  const statusConfig = {
    healthy: {
      label: 'Healthy',
      color: 'text-emerald-600 dark:text-emerald-400',
      ringColor: '#10b981',
      bg: 'bg-emerald-50 dark:bg-emerald-900/20',
      emoji: '✨',
    },
    warning: {
      label: 'Caution',
      color: 'text-amber-600 dark:text-amber-400',
      ringColor: '#f59e0b',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      emoji: '⚠️',
    },
    danger: {
      label: 'Over Budget',
      color: 'text-rose-600 dark:text-rose-400',
      ringColor: '#ef4444',
      bg: 'bg-rose-50 dark:bg-rose-900/20',
      emoji: '🔥',
    },
  };

  const cfg = statusConfig[status];

  // SVG radial gauge
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="card p-5">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">OpEx Budget Health</h2>

      <div className="flex flex-col items-center">
        {/* Radial Gauge */}
        <div className="relative w-36 h-36">
          <svg width="144" height="144" viewBox="0 0 144 144" className="transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-gray-100 dark:text-gray-800"
            />
            {/* Progress ring */}
            <motion.circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke={cfg.ringColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round(percentage)}%
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">spent</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className={clsx('flex items-center gap-1.5 mt-4 px-3 py-1.5 rounded-full text-xs font-semibold', cfg.bg, cfg.color)}>
          <span>{cfg.emoji}</span>
          <span>{cfg.label}</span>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mt-4 text-center">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">OpEx</p>
            <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{fmt(spent)}</p>
          </div>
          <div className="w-px bg-gray-200 dark:bg-gray-800" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Revenue</p>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{fmt(income)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

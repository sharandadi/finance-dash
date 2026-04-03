import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, RotateCcw } from 'lucide-react';
import clsx from 'clsx';
import AnimatedCounter from './AnimatedCounter';
import MiniSparkline from './MiniSparkline';
import useStore from '../store/useStore';
import { format, parseISO } from 'date-fns';

const SPARKLINE_COLORS = {
  balance: '#6366f1',
  income: '#10b981',
  expense: '#ef4444',
};

export default function SummaryCard({ label, amount, type, icon: Icon, color }) {
  const transactions = useStore((s) => s.transactions);
  const [isFlipped, setIsFlipped] = useState(false);
  const isPositive = type === 'income' || type === 'balance';
  const isNegative = type === 'expense';

  // Generate monthly sparkline data
  const sparkData = useMemo(() => {
    const monthlyMap = {};
    transactions.forEach((tx) => {
      const month = tx.date.slice(0, 7);
      if (!monthlyMap[month]) monthlyMap[month] = { income: 0, expense: 0 };
      if (tx.type === 'income') monthlyMap[month].income += tx.amount;
      else monthlyMap[month].expense += tx.amount;
    });

    const sortedMonths = Object.keys(monthlyMap).sort();
    if (type === 'balance') {
      let running = 0;
      return sortedMonths.map((m) => {
        running += monthlyMap[m].income - monthlyMap[m].expense;
        return running;
      });
    }
    if (type === 'income') {
      return sortedMonths.map((m) => monthlyMap[m].income);
    }
    return sortedMonths.map((m) => monthlyMap[m].expense);
  }, [transactions, type]);

  // Compute detailed breakdown for the back side
  const backDetails = useMemo(() => {
    const fmt = (n) =>
      new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

    if (type === 'balance') {
      const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const months = new Set(transactions.map((t) => t.date.slice(0, 7)));
      const savingsRate = income > 0 ? (((income - expense) / income) * 100).toFixed(1) : '0';
      return [
        { label: 'Total In', value: fmt(income), accent: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'Total Out', value: fmt(expense), accent: 'text-rose-600 dark:text-rose-400' },
        { label: 'Savings Rate', value: `${savingsRate}%`, accent: 'text-brand-600 dark:text-brand-400' },
        { label: 'Months Tracked', value: months.size, accent: 'text-gray-900 dark:text-white' },
      ];
    }

    if (type === 'income') {
      const incomeTx = transactions.filter((t) => t.type === 'income');
      const catMap = {};
      incomeTx.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
      const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];
      const lastIncome = [...incomeTx].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      const months = new Set(incomeTx.map((t) => t.date.slice(0, 7)));
      const avg = months.size > 0 ? amount / months.size : 0;
      return [
        { label: 'Top Source', value: topCat ? topCat[0] : '—', accent: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'Monthly Avg', value: fmt(avg), accent: 'text-gray-900 dark:text-white' },
        { label: 'Last Received', value: lastIncome ? format(parseISO(lastIncome.date), 'MMM d') : '—', accent: 'text-gray-900 dark:text-white' },
        { label: 'Total Sources', value: Object.keys(catMap).length, accent: 'text-brand-600 dark:text-brand-400' },
      ];
    }

    if (type === 'expense') {
      const expTx = transactions.filter((t) => t.type === 'expense');
      const catMap = {};
      expTx.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
      const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];
      const months = new Set(expTx.map((t) => t.date.slice(0, 7)));
      const avg = months.size > 0 ? amount / months.size : 0;
      const largest = expTx.reduce((max, t) => (t.amount > max.amount ? t : max), expTx[0]);
      return [
        { label: 'Top Category', value: topCat ? topCat[0] : '—', accent: 'text-rose-600 dark:text-rose-400' },
        { label: 'Monthly Avg', value: fmt(avg), accent: 'text-gray-900 dark:text-white' },
        { label: 'Largest', value: largest ? fmt(largest.amount) : '—', accent: 'text-rose-600 dark:text-rose-400' },
        { label: 'Categories', value: Object.keys(catMap).length, accent: 'text-brand-600 dark:text-brand-400' },
      ];
    }

    // Fallback for "Transactions" card
    const income = transactions.filter((t) => t.type === 'income');
    const expense = transactions.filter((t) => t.type === 'expense');
    const months = new Set(transactions.map((t) => t.date.slice(0, 7)));
    return [
      { label: 'Income Txns', value: income.length, accent: 'text-emerald-600 dark:text-emerald-400' },
      { label: 'Expense Txns', value: expense.length, accent: 'text-rose-600 dark:text-rose-400' },
      { label: 'Months', value: months.size, accent: 'text-brand-600 dark:text-brand-400' },
      { label: 'Avg / Month', value: months.size > 0 ? Math.round(transactions.length / months.size) : 0, accent: 'text-gray-900 dark:text-white' },
    ];
  }, [transactions, type, amount]);

  return (
    <div
      className="relative cursor-pointer select-none"
      style={{ perspective: '1200px', minHeight: '168px' }}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* ===== FRONT FACE ===== */}
        <div
          className="absolute inset-0 card p-5 overflow-hidden group"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Sparkline background */}
          <div className="absolute bottom-0 right-0 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
            <MiniSparkline
              data={sparkData}
              color={SPARKLINE_COLORS[type] || '#6366f1'}
              height={48}
              width={100}
            />
          </div>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className={clsx('flex items-center justify-center w-11 h-11 rounded-xl', color)}>
                <Icon size={22} strokeWidth={2} />
              </div>
              {isPositive && (
                <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold">
                  <TrendingUp size={14} />
                </div>
              )}
              {isNegative && (
                <div className="flex items-center gap-1 text-rose-500 text-xs font-semibold">
                  <TrendingDown size={14} />
                </div>
              )}
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{label}</p>
              <p className={clsx(
                'text-2xl font-bold tracking-tight',
                isNegative ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-white'
              )}>
                {type === 'percentage' ? (
                  <AnimatedCounter value={Math.abs(amount)} isCurrency={false} suffix="%" />
                ) : (
                  <AnimatedCounter value={Math.abs(amount)} prefix={isNegative ? '- ' : ''} />
                )}
              </p>
            </div>
          </div>

          {/* Click hint */}
          <div className="absolute bottom-2 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-[10px] text-gray-400 dark:text-gray-600">Click to flip</span>
          </div>
        </div>

        {/* ===== BACK FACE ===== */}
        <div
          className="absolute inset-0 card p-5 overflow-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="relative z-10 h-full flex flex-col">
            {/* Back header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={clsx('flex items-center justify-center w-8 h-8 rounded-lg', color)}>
                  <Icon size={16} strokeWidth={2} />
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{label}</span>
              </div>
              <RotateCcw size={14} className="text-gray-400 dark:text-gray-500" />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 flex-1">
              {backDetails.map((item, i) => (
                <div key={i}>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 dark:text-gray-500 mb-0.5">
                    {item.label}
                  </p>
                  <p className={clsx('text-sm font-bold', item.accent)}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

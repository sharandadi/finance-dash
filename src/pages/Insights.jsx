import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval, subMonths } from 'date-fns';
import {
  Trophy, TrendingDown, TrendingUp, BarChart2, Download, FileJson
} from 'lucide-react';
import useStore from '../store/useStore';
import SpendingHeatmap from '../components/SpendingHeatmap';
import GoalTracker from '../components/GoalTracker';
import clsx from 'clsx';

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.3, type: 'spring', stiffness: 200 },
  }),
};

function InsightCard({ icon: Icon, iconColor, iconBg, label, value, subtitle, index }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -3, boxShadow: '0 8px 25px -4px rgba(0,0,0,0.1)' }}
      className="card p-5 flex gap-4 cursor-default"
    >
      <div className={clsx('flex items-center justify-center w-12 h-12 rounded-xl shrink-0', iconBg)}>
        <Icon size={22} className={iconColor} strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-lg font-bold text-gray-900 dark:text-white leading-snug">{value}</p>
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
    </motion.div>
  );
}

export default function Insights() {
  const transactions = useStore((s) => s.transactions);

  const insights = useMemo(() => {
    const now = new Date(2026, 2, 31);
    const thisMonthStart = startOfMonth(now);
    const thisMonthEnd = endOfMonth(now);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd = endOfMonth(subMonths(now, 1));

    const expenses = transactions.filter((t) => t.type === 'expense');

    const catMap = {};
    expenses.forEach((tx) => {
      catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount;
    });
    const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    const thisMonthExpenses = expenses
      .filter((tx) => isWithinInterval(parseISO(tx.date), { start: thisMonthStart, end: thisMonthEnd }))
      .reduce((s, tx) => s + tx.amount, 0);
    const lastMonthExpenses = expenses
      .filter((tx) => isWithinInterval(parseISO(tx.date), { start: lastMonthStart, end: lastMonthEnd }))
      .reduce((s, tx) => s + tx.amount, 0);
    const monthPct = lastMonthExpenses > 0
      ? (((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100).toFixed(1)
      : null;

    const monthTotals = {};
    expenses.forEach((tx) => {
      const m = tx.date.slice(0, 7);
      monthTotals[m] = (monthTotals[m] || 0) + tx.amount;
    });
    const months = Object.values(monthTotals);
    const avgMonthly = months.length > 0 ? months.reduce((s, v) => s + v, 0) / months.length : 0;

    const incomeSourceMap = {};
    transactions.filter((t) => t.type === 'income').forEach((tx) => {
      incomeSourceMap[tx.category] = (incomeSourceMap[tx.category] || 0) + tx.amount;
    });
    const topIncome = Object.entries(incomeSourceMap).sort((a, b) => b[1] - a[1])[0];

    return { topCategory, monthPct, thisMonthExpenses, lastMonthExpenses, avgMonthly, topIncome };
  }, [transactions]);

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  const exportCSV = () => {
    const headers = ['id', 'date', 'description', 'category', 'type', 'amount'];
    const rows = transactions.map((tx) => headers.map((h) => tx[h]).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const json = JSON.stringify(transactions, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const monthPctNum = parseFloat(insights.monthPct);

  return (
    <motion.div variants={pageVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Spending Insights</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Automatically generated from your transaction data.</p>
        </div>
        <div className="flex gap-2">
          <motion.button onClick={exportCSV} className="btn-secondary" whileTap={{ scale: 0.95 }}>
            <Download size={15} />
            Export CSV
          </motion.button>
          <motion.button onClick={exportJSON} className="btn-secondary" whileTap={{ scale: 0.95 }}>
            <FileJson size={15} />
            Export JSON
          </motion.button>
        </div>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.topCategory && (
          <InsightCard
            index={0}
            icon={Trophy}
            iconBg="bg-amber-100 dark:bg-amber-900/30"
            iconColor="text-amber-600 dark:text-amber-400"
            label="Highest Spending Category"
            value={`${insights.topCategory[0]}: ${fmt(insights.topCategory[1])}`}
            subtitle="All-time across all transactions"
          />
        )}

        {insights.monthPct !== null && (
          <InsightCard
            index={1}
            icon={monthPctNum <= 0 ? TrendingDown : TrendingUp}
            iconBg={monthPctNum <= 0 ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-rose-100 dark:bg-rose-900/30'}
            iconColor={monthPctNum <= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}
            label="Monthly Comparison"
            value={`${Math.abs(monthPctNum)}% ${monthPctNum <= 0 ? 'less' : 'more'} than last month`}
            subtitle={`This month: ${fmt(insights.thisMonthExpenses)} vs last: ${fmt(insights.lastMonthExpenses)}`}
          />
        )}

        <InsightCard
          index={2}
          icon={BarChart2}
          iconBg="bg-brand-100 dark:bg-brand-900/30"
          iconColor="text-brand-600 dark:text-brand-400"
          label="Average Monthly Spend"
          value={fmt(insights.avgMonthly)}
          subtitle="Averaged across all recorded months"
        />

        {insights.topIncome && (
          <InsightCard
            index={3}
            icon={TrendingUp}
            iconBg="bg-emerald-100 dark:bg-emerald-900/30"
            iconColor="text-emerald-600 dark:text-emerald-400"
            label="Top Income Source"
            value={`${insights.topIncome[0]}: ${fmt(insights.topIncome[1])}`}
            subtitle="Cumulative income from this source"
          />
        )}
      </div>

      {/* Heatmap + Goal Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <SpendingHeatmap />
        </div>
        <div className="lg:col-span-2">
          <GoalTracker />
        </div>
      </div>
    </motion.div>
  );
}

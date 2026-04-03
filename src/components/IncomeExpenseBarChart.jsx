import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { format, parseISO } from 'date-fns';
import useStore from '../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">{label}</p>
        {payload.map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-6 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-gray-600 dark:text-gray-300">{p.name}</span>
            </span>
            <span className="font-bold text-gray-900 dark:text-white">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function IncomeExpenseBarChart() {
  const transactions = useStore((s) => s.transactions);

  const chartData = useMemo(() => {
    const monthlyMap = {};

    transactions.forEach((tx) => {
      const month = tx.date.slice(0, 7);
      if (!monthlyMap[month]) monthlyMap[month] = { income: 0, expense: 0 };
      if (tx.type === 'income') monthlyMap[month].income += tx.amount;
      else monthlyMap[month].expense += tx.amount;
    });

    return Object.entries(monthlyMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => ({
        month: format(parseISO(`${month}-01`), 'MMM'),
        Income: Math.round(data.income),
        Expenses: Math.round(data.expense),
      }));
  }, [transactions]);

  if (chartData.length === 0) {
    return (
      <div className="card p-5 h-[340px] flex flex-col items-center justify-center text-center">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Income vs Expenses</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Add transactions to compare.</p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Income vs Expenses</h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} barGap={4} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.15)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            width={45}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)', radius: 8 }} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          />
          <Bar
            dataKey="Income"
            fill="#10b981"
            radius={[6, 6, 0, 0]}
            isAnimationActive={true}
            animationDuration={1000}
          />
          <Bar
            dataKey="Expenses"
            fill="#ef4444"
            radius={[6, 6, 0, 0]}
            isAnimationActive={true}
            animationDuration={1000}
            animationBegin={200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

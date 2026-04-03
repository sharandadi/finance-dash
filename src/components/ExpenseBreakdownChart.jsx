import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useStore from '../store/useStore';

const COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#ef4444',
  '#8b5cf6', '#3b82f6', '#ec4899', '#14b8a6'
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0];
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{name}</p>
        <p className="text-sm font-bold text-gray-900 dark:text-white">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)}
        </p>
      </div>
    );
  }
  return null;
};

export default function ExpenseBreakdownChart() {
  const transactions = useStore((s) => s.transactions);
  const [hiddenCategories, setHiddenCategories] = useState(new Set());

  const allCategoryData = useMemo(() => {
    const map = {};
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        map[tx.category] = (map[tx.category] || 0) + tx.amount;
      });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const visibleData = allCategoryData.filter((d) => !hiddenCategories.has(d.name));

  const toggleCategory = (name) => {
    setHiddenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  if (allCategoryData.length === 0) {
    return (
    <div className="card h-full p-6 pb-2 min-h-[350px] flex flex-col">
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl">
          <PieChartIcon size={20} />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">OpEx Breakdown</h3>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">Add expenses to see categories.</p>
      </div>
    </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Expense Breakdown</h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={visibleData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            isAnimationActive={true}
            animationDuration={800}
          >
            {visibleData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[allCategoryData.findIndex(d => d.name === entry.name) % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Custom Interactive Legend */}
      <div className="flex flex-wrap gap-2 mt-3">
        {allCategoryData.map((entry, index) => (
          <button
            key={entry.name}
            onClick={() => toggleCategory(entry.name)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-150 border ${
              hiddenCategories.has(entry.name)
                ? 'opacity-40 bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 line-through'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-gray-700 dark:text-gray-300">{entry.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

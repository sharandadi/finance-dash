import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { format, parseISO } from 'date-fns';
import useStore from '../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{label}</p>
        <p className="text-sm font-bold text-brand-600 dark:text-brand-400">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions);

  const chartData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    const monthlyMap = {};

    sorted.forEach((tx) => {
      const month = tx.date.slice(0, 7);
      if (!monthlyMap[month]) monthlyMap[month] = 0;
      monthlyMap[month] += tx.type === 'income' ? tx.amount : -tx.amount;
    });

    let running = 0;
    return Object.entries(monthlyMap).map(([month, delta]) => {
      running += delta;
      return {
        month: format(parseISO(`${month}-01`), 'MMM yyyy'),
        balance: Math.round(running * 100) / 100,
      };
    });
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="card p-5 h-[296px] flex flex-col items-center justify-center text-center">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Balance Trend</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Add history to see your balance trend.</p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Balance Trend</h2>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.2)" vertical={false} />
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
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#balanceGrad)"
            dot={{ fill: '#6366f1', r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            isAnimationActive={true}
            animationDuration={1200}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

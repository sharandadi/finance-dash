import { useMemo, useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { format, parseISO, subDays, subMonths, startOfWeek, isAfter, startOfDay } from 'date-fns';
import useStore from '../store/useStore';
import clsx from 'clsx';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-100 dark:border-gray-800 rounded-xl px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5 font-medium">{label}</p>
        <p className="text-sm font-bold bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions);
  const [filter, setFilter] = useState('all'); // '7d', '3m', 'all'

  const chartData = useMemo(() => {
    if (transactions.length === 0) return [];

    // Sort ascending
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Calculate running balance for every transaction
    let running = 0;
    const history = sorted.map((tx) => {
      running += tx.type === 'income' ? tx.amount : -tx.amount;
      return { date: tx.date, balance: running };
    });

    const maxDate = new Date(history[history.length - 1].date);

    if (filter === '7d') {
      const cutoff = subDays(maxDate, 6); // 7 days including the max date
      let currentBal = 0;
      
      // Find balance right before the 7-day window
      for (const item of history) {
        if (new Date(item.date) < cutoff) currentBal = item.balance;
        else break;
      }

      const data = [];
      for (let i = 6; i >= 0; i--) {
        const d = subDays(maxDate, i);
        const dayStr = format(d, 'yyyy-MM-dd');
        
        // Find if there were transactions on this day to update the balance
        const txsOnDay = history.filter((x) => x.date.startsWith(dayStr));
        if (txsOnDay.length > 0) {
          currentBal = txsOnDay[txsOnDay.length - 1].balance;
        }

        data.push({
          label: format(d, 'MMM d'),
          balance: Math.round(currentBal * 100) / 100,
        });
      }
      return data;
    }

    if (filter === '3m') {
      const cutoff = subMonths(maxDate, 3);
      const dataMap = {};
      
      // We will group by week for the 3-month view
      history.forEach((item) => {
        const d = new Date(item.date);
        if (isAfter(d, cutoff)) {
          const weekStart = startOfWeek(d, { weekStartsOn: 1 });
          const key = format(weekStart, 'yyyy-MM-dd');
          dataMap[key] = item.balance; // Keep the latest balance of the week
        }
      });

      return Object.entries(dataMap)
        .sort()
        .map(([key, balance]) => ({
          label: format(parseISO(key), 'MMM d'),
          balance: Math.round(balance * 100) / 100,
        }));
    }

    // Default 'all' - Group by Month
    const monthlyMap = {};
    history.forEach((item) => {
      const month = item.date.slice(0, 7);
      monthlyMap[month] = item.balance; // keep latest balance of the month
    });

    return Object.entries(monthlyMap).map(([month, balance]) => ({
      label: format(parseISO(`${month}-01`), 'MMM yyyy'),
      balance: Math.round(balance * 100) / 100,
    }));
  }, [transactions, filter]);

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-base font-bold text-gray-900 dark:text-white tracking-tight">Balance Trend</h2>
        
        {/* Dynamic Filters */}
        <div className="flex bg-gray-100/80 dark:bg-gray-800/80 rounded-xl p-1 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
          {[
            { id: '7d', label: '7 Days' },
            { id: '3m', label: '3 Months' },
            { id: 'all', label: 'Monthly' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={clsx(
                'px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-300',
                filter === f.id
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="50%" stopColor="#d946ef" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#d946ef" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.15)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            minTickGap={20}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            width={45}
            // Domain dynamic to have some padding
            domain={['auto', 'auto']}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(6,182,212,0.2)', strokeWidth: 2, strokeDasharray: '4 4' }} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="url(#balanceGrad)"
            strokeWidth={3}
            fill="url(#balanceGrad)"
            dot={{ fill: '#d946ef', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff', fill: '#06b6d4' }}
            isAnimationActive={true}
            animationDuration={800}
            animationEasing="ease-in-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

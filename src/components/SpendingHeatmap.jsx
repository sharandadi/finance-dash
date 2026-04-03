import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { format, parseISO, eachDayOfInterval, startOfMonth, endOfMonth, getDay, subMonths } from 'date-fns';
import useStore from '../store/useStore';
import clsx from 'clsx';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function SpendingHeatmap() {
  const transactions = useStore((s) => s.transactions);
  const [tooltip, setTooltip] = useState(null);

  // Generate heatmap data for last 3 months
  const { weeks, maxAmount } = useMemo(() => {
    const now = new Date(2026, 2, 31); // match mock data
    const start = startOfMonth(subMonths(now, 2));
    const end = endOfMonth(now);

    // Sum expenses per day
    const dayMap = {};
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        const d = tx.date;
        dayMap[d] = (dayMap[d] || 0) + tx.amount;
      });

    const allDays = eachDayOfInterval({ start, end });
    let maxAmount = 0;

    const cells = allDays.map((day) => {
      const key = format(day, 'yyyy-MM-dd');
      const amount = dayMap[key] || 0;
      if (amount > maxAmount) maxAmount = amount;
      return { date: day, key, amount, dayOfWeek: getDay(day) };
    });

    // Group into weeks (columns)
    const weeks = [];
    let currentWeek = new Array(7).fill(null);

    cells.forEach((cell) => {
      if (cell.dayOfWeek === 0 && currentWeek.some((c) => c !== null)) {
        weeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
      currentWeek[cell.dayOfWeek] = cell;
    });
    if (currentWeek.some((c) => c !== null)) {
      weeks.push(currentWeek);
    }

    return { weeks, maxAmount };
  }, [transactions]);

  const getIntensity = (amount) => {
    if (amount === 0) return 'bg-gray-100 dark:bg-gray-800';
    const ratio = amount / (maxAmount || 1);
    if (ratio < 0.25) return 'bg-rose-200 dark:bg-rose-900/40';
    if (ratio < 0.5) return 'bg-rose-300 dark:bg-rose-800/60';
    if (ratio < 0.75) return 'bg-rose-400 dark:bg-rose-700/70';
    return 'bg-rose-500 dark:bg-rose-600';
  };

  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  return (
    <div className="card p-5">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">OpEx Heatmap</h2>

      <div className="overflow-x-auto">
        <div className="inline-flex gap-0.5">
          {/* Day labels */}
          <div className="flex flex-col gap-0.5 mr-1.5 pt-0">
            {WEEKDAYS.map((d, i) => (
              <div key={i} className="w-3 h-3 flex items-center justify-center text-[9px] text-gray-400 dark:text-gray-500">
                {i % 2 === 1 ? d : ''}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-0.5">
              {week.map((cell, di) => (
                <motion.div
                  key={`${wi}-${di}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: wi * 0.02 + di * 0.01, duration: 0.2 }}
                  className={clsx(
                    'w-3 h-3 rounded-sm cursor-default transition-all duration-100',
                    cell ? getIntensity(cell.amount) : 'bg-transparent',
                    cell && 'hover:ring-2 hover:ring-brand-400 hover:ring-offset-1 dark:hover:ring-offset-gray-900'
                  )}
                  onMouseEnter={() => cell && setTooltip({ date: cell.key, amount: cell.amount })}
                  onMouseLeave={() => setTooltip(null)}
                  title={cell ? `${format(cell.date, 'MMM d, yyyy')}: ${fmt(cell.amount)}` : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {tooltip ? `${format(parseISO(tooltip.date), 'MMM d, yyyy')}: ${fmt(tooltip.amount)}` : 'Hover to see daily OpEx'}
        </span>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-gray-400">Less</span>
          <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800" />
          <div className="w-3 h-3 rounded-sm bg-rose-200 dark:bg-rose-900/40" />
          <div className="w-3 h-3 rounded-sm bg-rose-300 dark:bg-rose-800/60" />
          <div className="w-3 h-3 rounded-sm bg-rose-400 dark:bg-rose-700/70" />
          <div className="w-3 h-3 rounded-sm bg-rose-500 dark:bg-rose-600" />
          <span className="text-[10px] text-gray-400">More</span>
        </div>
      </div>
    </div>
  );
}

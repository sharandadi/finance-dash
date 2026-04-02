import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import clsx from 'clsx';

export default function SummaryCard({ label, amount, type, icon: Icon, color }) {
  const isPositive = type === 'income' || type === 'balance';
  const isNegative = type === 'expense';

  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));

  return (
    <motion.div
      className="card p-5 cursor-default"
      whileHover={{ y: -4, boxShadow: '0 10px 30px -5px rgba(0,0,0,0.12)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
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
          {isNegative ? '- ' : ''}{formattedAmount}
        </p>
      </div>
    </motion.div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { Pencil, Trash2, FolderOpen } from 'lucide-react';
import useStore from '../store/useStore';
import clsx from 'clsx';

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.2 },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.15 } },
};

const CATEGORY_COLORS = {
  'Payroll': 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  'Software': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'Marketing': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Legal & Compliance': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  'Office': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  'Travel & Meals': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  'Sales Revenue': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  'Investment / Funding': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  'Other': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
};

export default function TransactionTable({ transactions, isAdmin, onEdit }) {
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  if (transactions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 gap-4"
      >
        <FolderOpen size={56} className="text-gray-300 dark:text-gray-700" strokeWidth={1.2} />
        <div className="text-center">
          <p className="text-base font-semibold text-gray-500 dark:text-gray-400">No transactions found</p>
          <p className="text-sm text-gray-400 dark:text-gray-600 mt-1">Try adjusting your filters or add a new transaction.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[640px]">
        <thead>
          <tr className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Description</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3 text-right">Amount</th>
            {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {transactions.map((tx, i) => (
              <motion.tr
                key={tx.id}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={clsx(
                  'border-t border-gray-50 dark:border-gray-800/50',
                  i % 2 === 0
                    ? 'bg-white dark:bg-gray-900'
                    : 'bg-gray-50/50 dark:bg-gray-900/50',
                  'hover:bg-brand-50/30 dark:hover:bg-brand-900/10 transition-colors duration-100'
                )}
              >
                <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {format(parseISO(tx.date), 'MMM d, yyyy')}
                </td>
                <td className="px-4 py-3.5 text-sm font-medium text-gray-900 dark:text-gray-100 max-w-[200px] sm:max-w-[300px] truncate" title={tx.description}>
                  {tx.description}
                </td>
                <td className="px-4 py-3.5">
                  <span className={clsx('badge', CATEGORY_COLORS[tx.category] || CATEGORY_COLORS.Other)}>
                    {tx.category}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={tx.type === 'income' ? 'badge-income' : 'badge-expense'}>
                    {tx.type}
                  </span>
                </td>
                <td className={clsx(
                  'px-4 py-3.5 text-sm font-bold text-right whitespace-nowrap',
                  tx.type === 'income'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                )}>
                  {tx.type === 'income' ? '+' : '-'}
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(tx.amount)}
                </td>
                {isAdmin && (
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <motion.button
                        onClick={() => onEdit(tx)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
                        whileTap={{ scale: 0.9 }}
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </motion.button>
                      <motion.button
                        onClick={() => deleteTransaction(tx.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                        whileTap={{ scale: 0.9 }}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </div>
                  </td>
                )}
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}

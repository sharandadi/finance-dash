import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import useStore from '../store/useStore';
import SummaryCard from '../components/SummaryCard';
import BalanceTrendChart from '../components/BalanceTrendChart';
import ExpenseBreakdownChart from '../components/ExpenseBreakdownChart';

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

export default function Overview() {
  const transactions = useStore((s) => s.transactions);

  const { totalIncome, totalExpenses, totalBalance } = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;
    transactions.forEach((tx) => {
      if (tx.type === 'income') totalIncome += tx.amount;
      else totalExpenses += tx.amount;
    });
    return { totalIncome, totalExpenses, totalBalance: totalIncome - totalExpenses };
  }, [transactions]);

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          label="Total Balance"
          amount={totalBalance}
          type="balance"
          icon={DollarSign}
          color="bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400"
        />
        <SummaryCard
          label="Total Income"
          amount={totalIncome}
          type="income"
          icon={ArrowUpCircle}
          color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
        />
        <SummaryCard
          label="Total Expenses"
          amount={totalExpenses}
          type="expense"
          icon={ArrowDownCircle}
          color="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-2">
          <ExpenseBreakdownChart />
        </div>
      </div>
    </motion.div>
  );
}

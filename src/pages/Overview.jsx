import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';
import useStore from '../store/useStore';
import SummaryCard from '../components/SummaryCard';
import BalanceTrendChart from '../components/BalanceTrendChart';
import ExpenseBreakdownChart from '../components/ExpenseBreakdownChart';
import IncomeExpenseBarChart from '../components/IncomeExpenseBarChart';
import RecentTransactions from '../components/RecentTransactions';
import BudgetGauge from '../components/BudgetGauge';

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function Overview() {
  const transactions = useStore((s) => s.transactions);

  const { totalIncome, totalExpenses, netProfit, netMargin } = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;
    transactions.forEach((tx) => {
      if (tx.type === 'income') totalIncome += tx.amount;
      else totalExpenses += tx.amount;
    });
    const netProfit = totalIncome - totalExpenses;
    const netMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;
    
    return {
      totalIncome,
      totalExpenses,
      netProfit,
      netMargin,
    };
  }, [transactions]);

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          label="Gross Revenue"
          amount={totalIncome}
          type="income"
          icon={ArrowUpCircle}
          color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
        />
        <SummaryCard
          label="Operating Costs"
          amount={totalExpenses}
          type="expense"
          icon={ArrowDownCircle}
          color="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
        />
        <SummaryCard
          label="Net Profit"
          amount={netProfit}
          type="balance"
          icon={DollarSign}
          color="bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400"
        />
        <SummaryCard
          label="Net Margin"
          amount={netMargin}
          type="percentage"
          icon={Wallet}
          color="bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400"
        />
      </div>

      {/* Row 2: Balance Trend + Expense Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-2">
          <ExpenseBreakdownChart />
        </div>
      </div>

      {/* Row 3: Income vs Expenses Bar + Budget Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <IncomeExpenseBarChart />
        </div>
        <div className="lg:col-span-2">
          <BudgetGauge />
        </div>
      </div>

      {/* Row 4: Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentTransactions />
      </div>
    </motion.div>
  );
}

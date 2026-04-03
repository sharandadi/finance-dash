import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import TransactionToolbar from '../components/TransactionToolbar';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

export default function Transactions() {
  const transactions = useStore((s) => s.transactions);
  const role = useStore((s) => s.role);
  const isAdmin = role === 'admin';

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const filtered = useMemo(() => {
    const list = transactions
      .filter((tx) => {
        const q = search.toLowerCase();
        const matchesSearch = !q || tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q);
        const matchesType = filterType === 'all' || tx.type === filterType;
        const matchesCategory = filterCategory === 'all' || tx.category === filterCategory;
        return matchesSearch && matchesType && matchesCategory;
      });

    return list.sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });
  }, [transactions, search, filterType, filterCategory, sortBy]);

  const handleAdd = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingTx(null);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <TransactionToolbar
        search={search}
        onSearch={setSearch}
        filterType={filterType}
        onFilterType={setFilterType}
        filterCategory={filterCategory}
        onFilterCategory={setFilterCategory}
        sortBy={sortBy}
        onSortBy={setSortBy}
        isAdmin={isAdmin}
        onAdd={handleAdd}
      />

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <span className="text-sm font-semibold text-gray-900 dark:text-white">
            {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
          </span>
          {(search || filterType !== 'all' || filterCategory !== 'all' || sortBy !== 'date-desc') && (
            <button
              onClick={() => { setSearch(''); setFilterType('all'); setFilterCategory('all'); setSortBy('date-desc'); }}
              className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
        <TransactionTable
          transactions={filtered}
          isAdmin={isAdmin}
          onEdit={handleEdit}
        />
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleClose}
        editingTx={editingTx}
      />
    </motion.div>
  );
}

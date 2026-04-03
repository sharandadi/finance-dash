import { Search, Plus, SlidersHorizontal, ArrowUpDown, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../store/useStore';

export default function TransactionToolbar({
  search, onSearch,
  filterType, onFilterType,
  filterCategory, onFilterCategory,
  sortBy, onSortBy,
  isAdmin, onAdd
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search Input */}
      <div className="relative flex-1">
        <input
          className="input pl-9"
          type="search"
          placeholder="Search by description or category..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <div className="relative">
          <select
            className="select pl-8 pr-8 min-w-[130px]"
            value={filterType}
            onChange={(e) => onFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <SlidersHorizontal size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            className="select pl-8 pr-8 min-w-[130px]"
            value={filterCategory}
            onChange={(e) => onFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <Tag size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
        
        {/* Sorting Dropdown */}
        <div className="relative hidden md:block">
          <select
            className="select pl-8 pr-8 min-w-[150px]"
            value={sortBy}
            onChange={(e) => onSortBy(e.target.value)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
          </select>
          <ArrowUpDown size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Add Button — Admin Only */}
      {isAdmin && (
        <motion.button
          onClick={onAdd}
          className="btn-primary whitespace-nowrap"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={16} />
          Add Transaction
        </motion.button>
      )}
    </div>
  );
}

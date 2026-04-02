import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import useStore, { CATEGORIES } from '../store/useStore';
import clsx from 'clsx';

const DEFAULT_FORM = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
};

export default function TransactionModal({ isOpen, onClose, editingTx }) {
  const { addTransaction, updateTransaction, isSaving } = useStore();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTx) {
      setForm({
        description: editingTx.description,
        amount: String(editingTx.amount),
        type: editingTx.type,
        category: editingTx.category,
        date: editingTx.date,
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});
  }, [editingTx, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const txData = {
      description: form.description.trim(),
      amount: parseFloat(Number(form.amount).toFixed(2)),
      type: form.type,
      category: form.category,
      date: form.date,
    };

    if (editingTx) {
      updateTransaction(editingTx.id, txData);
    } else {
      addTransaction(txData);
    }
    onClose();
  };

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 w-full max-w-md card p-6"
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {editingTx ? 'Edit Transaction' : 'Add Transaction'}
              </h2>
              <button onClick={onClose} className="btn-secondary !px-2 !py-2">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type Toggle */}
              <div>
                <label className="label">Type</label>
                <div className="flex gap-2">
                  {['income', 'expense'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => update('type', t)}
                      className={clsx(
                        'flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all duration-150',
                        form.type === t
                          ? t === 'income'
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="label">Amount (USD)</label>
                <input
                  className={clsx('input', errors.amount && 'ring-2 ring-rose-500')}
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => update('amount', e.target.value)}
                />
                {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
              </div>

              {/* Category */}
              <div>
                <label className="label">Category</label>
                <select
                  className="select"
                  value={form.category}
                  onChange={(e) => update('category', e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="label">Date</label>
                <input
                  className={clsx('input', errors.date && 'ring-2 ring-rose-500')}
                  type="date"
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                />
                {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
              </div>

              {/* Description */}
              <div>
                <label className="label">Description</label>
                <input
                  className={clsx('input', errors.description && 'ring-2 ring-rose-500')}
                  type="text"
                  placeholder="e.g. Grocery shopping"
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                />
                {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  disabled={isSaving}
                  className={clsx("btn-primary flex-1 justify-center", isSaving && "opacity-75 cursor-not-allowed")}
                  whileTap={!isSaving ? { scale: 0.95 } : {}}
                >
                  {isSaving && <Loader2 size={16} className="animate-spin" />}
                  {editingTx ? 'Save Changes' : 'Add Transaction'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockApi } from '../api/mockApi';

const CATEGORIES = [
  'Payroll', 'Software', 'Marketing', 'Legal & Compliance',
  'Office', 'Travel & Meals', 'Sales Revenue', 'Investment / Funding', 'Other'
];

const useStore = create(
  persist(
    (set, get) => ({
      // --- State ---
      transactions: [],
      isLoading: true, // initial fetch state
      isSaving: false, // loading state for add/edit/delete
      role: 'admin',
      theme: 'light',
      
      // --- API Actions ---
      fetchTransactions: async () => {
        set({ isLoading: true });
        try {
          const data = await mockApi.getTransactions();
          set({ transactions: data, isLoading: false });
        } catch (error) {
          console.error("Failed to fetch transactions:", error);
          set({ isLoading: false });
        }
      },

      addTransaction: async (transaction) => {
        set({ isSaving: true });
        try {
          const newTx = await mockApi.addTransaction(transaction);
          set((state) => ({
            transactions: [newTx, ...state.transactions],
            isSaving: false,
          }));
        } catch (error) {
          console.error(error);
          set({ isSaving: false });
        }
      },

      updateTransaction: async (id, updatedFields) => {
        set({ isSaving: true });
        try {
          const updatedTx = await mockApi.updateTransaction(id, updatedFields);
          set((state) => ({
            transactions: state.transactions.map((tx) =>
              tx.id === id ? updatedTx : tx
            ),
            isSaving: false,
          }));
        } catch (error) {
          console.error(error);
          set({ isSaving: false });
        }
      },

      deleteTransaction: async (id) => {
        set({ isSaving: true });
        try {
          await mockApi.deleteTransaction(id);
          set((state) => ({
            transactions: state.transactions.filter((tx) => tx.id !== id),
            isSaving: false,
          }));
        } catch (error) {
          console.error(error);
          set({ isSaving: false });
        }
      },

      // --- Role Actions ---
      setRole: (role) => set({ role }),

      // --- Theme Actions ---
      toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      initTheme: () => {
        const theme = get().theme;
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
    }),
    {
      name: 'findash-storage',
      // Only persist role and theme.
      // Transactions are handled by the mock API!
      partialize: (state) => ({
        role: state.role,
        theme: state.theme,
      }),
    }
  )
);

export { CATEGORIES };
export default useStore;

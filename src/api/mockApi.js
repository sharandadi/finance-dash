import initialTransactions from '../data/transactions.json';

const DB_KEY = 'findash-business-db-v1';

// Helper to simulate network latency
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Read from our fake database
  getDb: () => {
    let db = localStorage.getItem(DB_KEY);
    if (!db) {
      localStorage.setItem(DB_KEY, JSON.stringify(initialTransactions));
      return initialTransactions;
    }
    return JSON.parse(db);
  },

  saveDb: (data) => {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  },

  // Simulated Endpoints
  getTransactions: async () => {
    await delay(800); // 800ms latency
    return mockApi.getDb();
  },

  addTransaction: async (transaction) => {
    await delay(600);
    const db = mockApi.getDb();
    const newTx = { ...transaction, id: `t${Date.now()}` };
    const updated = [newTx, ...db];
    mockApi.saveDb(updated);
    return newTx;
  },

  updateTransaction: async (id, updatedFields) => {
    await delay(600);
    const db = mockApi.getDb();
    const updated = db.map(tx => tx.id === id ? { ...tx, ...updatedFields } : tx);
    mockApi.saveDb(updated);
    return updated.find(tx => tx.id === id);
  },

  deleteTransaction: async (id) => {
    await delay(600);
    const db = mockApi.getDb();
    const updated = db.filter(tx => tx.id !== id);
    mockApi.saveDb(updated);
    return true;
  }
};

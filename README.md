# FinDash — Finance Dashboard UI

A modern, fully-featured personal finance dashboard built with React 18 + Vite. Built as an assignment submission demonstrating component architecture, state management, RBAC, and polished UX.

## 🚀 Quick Start

```bash
# Clone the repo or navigate to project dir
cd goat

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🧰 Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 (dark mode) |
| State | Zustand (with localStorage persistence) |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Utilities | date-fns, clsx |

## 📋 Features

### 🏠 Overview Dashboard
- **Summary Cards** — Total Balance, Income, and Expenses calculated dynamically from transaction state (never stored directly, always derived)
- **Balance Trend Chart** — 6-month area chart with gradient fill, animated on load, and a custom tooltip
- **Expense Breakdown Chart** — Donut chart by category with an interactive legend (click to toggle categories in/out)
- Card hover effects with subtle lift animation (Framer Motion spring)

### 💳 Transactions Manager
- **Full CRUD** — Add, Edit, and Delete transactions (Admin role only)
- **Real-time Search** — Filters by description or category as you type
- **Multi-filter** — Filter by type (Income/Expense) and category simultaneously
- **Stagger Animation** — Table rows animate in sequentially on load
- **Empty State** — Friendly illustration shown when no results match
- **Color-coded Amounts** — Green for income, red for expenses
- **Category Badges** — Color-coded per category for quick scanning

### 💡 Insights
- **Highest Spending Category** — All-time top spender
- **Monthly Comparison** — % change in spending vs. last month
- **Average Monthly Spend** — Averaged across all months on record
- **Top Income Source** — Category that has earned the most
- **Export** — Download all transactions as CSV or JSON

### ⚡️ Command Palette (Premium UX)
Press `Cmd + K` or `Ctrl + K` anywhere in the app to open the global Command Palette.
- Provides immediate keyboard navigation to pages
- Toggle themes and switch roles without a mouse
- Built natively using React Portals, global `keydown` listeners, and state manipulation

### ☁️ Mock API Integration
Simulated backend communication for a realistic feel:
- **`src/api/mockApi.js`**: Contains realistic async methods wrapped in Promises with `setTimeout` delays (600-800ms).
- Persists to standard `localStorage` acting as the mock DB.
- **Loading States**: Global dashboard spinner on initial fetch, and component-level disabling/spinning on the Add Transaction button while saving.

### 🎭 Role-Based UI
Switch roles using the **pill toggle** in the top header bar, or via `Cmd + K`:

| Feature | Viewer | Admin |
|---|---|---|
| View all data & charts | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Add transactions | ❌ | ✅ |
| Edit transactions | ❌ | ✅ |
| Delete transactions | ❌ | ✅ |

### 🌙 Dark Mode
Toggle via the **Moon/Sun button** in the sidebar (desktop) or bottom nav (mobile). Preference is persisted across page refreshes.

### 💾 Data Persistence
All transactions, the selected role, and the theme preference are stored in `localStorage` via Zustand's `persist` middleware. Add a transaction, refresh the page — it's still there.

## 📁 Project Structure

```
src/
├── api/
│   └── mockApi.js               # Simulated backend with delays and localStorage DB
├── components/
│   ├── Sidebar.jsx              # Desktop sidebar + mobile bottom nav
│   ├── TopHeader.jsx            # Page title, role switcher, avatar
│   ├── CommandPalette.jsx       # Global Cmd+K spotlight search
│   ├── SummaryCard.jsx          # Reusable KPI card with hover animation
│   ├── BalanceTrendChart.jsx    # Recharts AreaChart (6-month balance)
│   ├── ExpenseBreakdownChart.jsx # Recharts PieChart (donut) with interactive legend
│   ├── TransactionToolbar.jsx   # Search, filter, and Add button
│   ├── TransactionTable.jsx     # Table with stagger, RBAC actions, empty state
│   └── TransactionModal.jsx     # Add/Edit modal with async form validation
├── layouts/
│   └── AppLayout.jsx            # Sidebar + Header + Command Palette + Outlet wrapper
├── pages/
│   ├── Overview.jsx             # Dashboard home
│   ├── Transactions.jsx         # CRUD transaction manager
│   └── Insights.jsx             # Analytics + CSV/JSON export
├── store/
│   └── useStore.js              # Zustand store with async thunks and loading state
├── data/
│   └── transactions.json        # 35 mock transactions (Oct 2025 – Mar 2026)
├── App.jsx                      # React Router v6 routes
└── main.jsx                     # App entry with BrowserRouter
```

## 📐 Architecture & Data Flow

```mermaid
graph TD
    subgraph Routing & Shell
        Router[React Router v6] --> AL[App Layout]
        AL --> Sidebar[Sidebar Navigation]
        AL --> Header[Top Header & RBAC Toggle]
        AL --> CmdK[Command Palette Cmd+K]
        AL --> Pages{Route Pages}
    end

    subgraph Features
        Pages --> O[Overview Dashboard]
        Pages --> T[Transactions Manager]
        Pages --> I[Insights & Export]
    end

    subgraph State Management
        O -.-> |Reads Derived State| Z(Zustand Store)
        T -.-> |Dispatches CRUD| Z
        I -.-> |Reads Analytics| Z
        Header -.-> |Toggles Role/Theme| Z
    end

    subgraph Processing Layer
        Z -->|Async Thunks + Delay| API{Mock API Service}
        API -->|Read/Write JSON| DB[(Local Storage DB)]
    end
```

## 🎨 Design Decisions

- **Derived State** — Totals (Balance, Income, Expenses) are never stored in state. They are calculated on the fly with `useMemo`, so they can never drift out of sync with the transaction list.
- **Tailwind `darkMode: 'class'`** — Dark mode is toggled programmatically by adding/removing a `dark` class on `<html>`, controlled by the Zustand store (and re-applied on app load).
- **Framer Motion** — Used purposefully: page fade+slide transitions (0.2s), modal spring scale, table row stagger (0.04s per row), button tap scale (0.95).
- **Responsive Layout** — Desktop uses a left sidebar; mobile collapses it into a fixed bottom tab bar. All grids use `sm:` and `lg:` breakpoints.

## 📝 Assumptions
- Mock data is seeded from `transactions.json` on first load. After that, Zustand + `mockApi` takes over.
- "This month" on the Insights page is treated as March 2026 to match the mock data range.

## 🛡 Handling Edge Cases
- **Missing Data (Empty States)**: If no transactions exist, charts and tables fail gracefully and render beautiful Empty State fallback illustrations prompting the user to add data.
- **Text Overflow**: Long transaction descriptions in the table use CSS `truncate` to prevent layout breakage.
- **Async Handling**: If the user continually taps "Save", the button disables itself during the synthetic Mock API latency gap to prevent duplicate transactions. Form inputs are thoroughly validated.

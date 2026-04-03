# FinDash — B2B Finance Dashboard UI

A modern, fully-featured B2B finance dashboard built with React 18 + Vite. Built to demonstrate component architecture, state management, RBAC, and a highly polished, premium glassmorphic UX for B2B/SaaS applications.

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
| Styling | Tailwind CSS v3 (dark mode, glassmorphism) |
| State | Zustand (with localStorage persistence) |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Utilities | date-fns, clsx |

## 📋 Features

### 🏢 B2B Financial Overview Dashboard
- **Business KPIs** — Gross Revenue, Operating Costs (OpEx), Net Profit, and Net Margin % calculated dynamically from transaction state (never stored directly, always derived).
- **Cash Flow Trend Chart** — 6-month area chart with gradient fill, animated on load, and a custom tooltip.
- **OpEx Breakdown Chart** — Donut chart by B2B category (Payroll, Software, Marketing, Office, etc.) with an interactive legend.
- **Card Hover Effects** — Interactive 3D glassmorphic cards with subtle lift animation (Framer Motion spring). Click to flip for deeper SaaS metrics.

### 💳 Transactions Manager
- **Full CRUD** — Add, Edit, and Delete transactions (Admin role only).
- **Real-time Search & Multi-filter** — Filter by SaaS categories, descriptions, or transaction type (Income/Expense).
- **Stagger Animation & Empty State** — Table rows animate sequentially; friendly illustration shown when no results match.
- **Category Badges** — Professionally color-coded per business category (e.g., Violet for Payroll, Emerald for Legal & Compliance).

### 💡 Analytics & Insights
- **OpEx Budgets** — Dynamic progress trackers against monthly operating budgets for Marketing, Payroll, Software, and Office equipment.
- **OpEx Heatmap** — Github-style daily heatmap tracking operational expenditure intensity over the last 90 days.
- **Monthly Comparison & Top Sources** — % change in spending vs. last month and top revenue sources.
- **Export** — Download all business transactions as CSV or JSON for accounting software.

### ⚡️ Command Palette (Premium UX)
Press `Cmd + K` or `Ctrl + K` anywhere in the app to open the global Command Palette.
- Provides immediate keyboard navigation to pages
- Toggle themes and switch roles without a mouse
- Built natively using React Portals, global `keydown` listeners, and state manipulation

### ☁️ Mock API Integration
Simulated backend communication for a realistic feel:
- **`src/api/mockApi.js`**: Contains realistic async methods wrapped in Promises with `setTimeout` delays (600-800ms).
- Persists to standard `localStorage` acting as the mock DB (`findash-business-db-v1`).
- **Loading States**: Global dashboard spinner on initial fetch, and component-level disabling/spinning on the Add Transaction button while saving.

### 🎭 Role-Based UI
Switch roles via the left Sidebar, or via `Cmd + K`:

| Feature | Viewer | Admin |
|---|---|---|
| View OpEx & Revenue | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Add transactions | ❌ | ✅ |
| Edit transactions | ❌ | ✅ |
| Delete transactions | ❌ | ✅ |

### 🌙 Dark Mode
FinDash features a deeply integrated, glow-enhanced dark mode utilizing radial background gradients and translucent `backdrop-blur` classes. Toggled via the Sidebar, preference is persisted across page refreshes.

### 💾 Data Persistence
All B2B transactions, the selected role, and the theme preference are stored in `localStorage` via Zustand's `persist` middleware.

## 📁 Project Structure

```
src/
├── api/
│   └── mockApi.js               # Simulated backend with delays and localStorage DB
├── components/
│   ├── Sidebar.jsx              # Comprehensive desktop sidebar + mobile bottom nav
│   ├── TopHeader.jsx            # Minimal header with Spotlight search
│   ├── CommandPalette.jsx       # Global Cmd+K spotlight search
│   ├── SummaryCard.jsx          # Reusable 3D flipping KPI card
│   ├── BalanceTrendChart.jsx    # Recharts AreaChart (6-month balance trend)
│   ├── ExpenseBreakdownChart.jsx # Recharts PieChart (OpEx donut)
│   ├── TransactionToolbar.jsx   # Search, filter, and Add button
│   ├── TransactionTable.jsx     # Table with stagger, RBAC actions, empty state
│   └── TransactionModal.jsx     # Add/Edit modal with async form validation
├── layouts/
│   └── AppLayout.jsx            # Sidebar + Header + Command Palette + Outlet wrapper
├── pages/
│   ├── Overview.jsx             # Dashboard home for KPIs
│   ├── Transactions.jsx         # CRUD transaction manager
│   └── Insights.jsx             # Analytics + CSV/JSON export
├── store/
│   └── useStore.js              # Zustand store with async thunks and loading state
├── data/
│   └── transactions.json        # Mock B2B transactions (Oct 2025 – Mar 2026)
├── App.jsx                      # React Router v6 routes
└── main.jsx                     # App entry with BrowserRouter
```

## 📐 Architecture & Data Flow

```mermaid
graph TD
    subgraph Routing & Shell
        Router[React Router v6] --> AL[App Layout]
        AL --> Sidebar[Sidebar Navigation & Config]
        AL --> Header[Top Header]
        AL --> CmdK[Command Palette Cmd+K]
        AL --> Pages{Route Pages}
    end

    subgraph Features
        Pages --> O[Overview Dashboard]
        Pages --> T[Transactions Manager]
        Pages --> I[Insights & Analytics]
    end

    subgraph State Management
        O -.-> |Reads Derived Metrics| Z(Zustand Store)
        T -.-> |Dispatches CRUD| Z
        I -.-> |Reads Analytics| Z
        Sidebar -.-> |Toggles Role/Theme| Z
    end

    subgraph Processing Layer
        Z -->|Async Thunks + Delay| API{Mock API Service}
        API -->|Read/Write JSON| DB[(Local Storage DB)]
    end
```

## 🎨 Design Decisions

- **Derived State** — Totals (Revenue, OpEx, Margins) are never stored in state. They are calculated on the fly with `useMemo`, so they can never drift out of sync with the transaction list.
- **Tailwind `darkMode: 'class'`** — Dark mode is toggled programmatically by adding/removing a `dark` class on `<html>`, controlled by the Zustand store (and re-applied on app load).
- **Framer Motion** — Used purposefully: page fade+slide transitions (0.2s), 3D metric card flips, table row stagger (0.04s per row), button tap scale (0.95).

## 📝 Assumptions
- Mock data is seeded from `transactions.json` on first load into local storage (`findash-business-db-v1`). After that, Zustand + `mockApi` takes over.
- "This month" on the Insights page is treated as March 2026 to match the mock data range.

## 🛡 Handling Edge Cases
- **Missing Data (Empty States)**: If no transactions exist, charts and tables fail gracefully and render beautiful Empty State fallback illustrations prompting the user to add data.
- **Text Overflow**: Long transaction descriptions in the table use CSS `truncate` to prevent layout breakage.
- **Async Handling**: If the user continually taps "Save", the button disables itself during the synthetic Mock API latency gap to prevent duplicate transactions. Form inputs are thoroughly validated.

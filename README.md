# FinDash — B2B Finance & SaaS Dashboard UI

A modern, fully-featured business finance and SaaS dashboard built with React 18 + Vite. Built to demonstrate component architecture, state management, RBAC, and a highly polished, premium glassmorphic UX for B2B applications.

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

## 📋 Features

### 🏢 B2B Financial Overview Dashboard
- **Business KPIs** — Gross Revenue, Operating Costs (OpEx), Net Profit, and Net Margin % calculated dynamically from transaction state.
- **Cash Flow Trend Chart** — 6-month area chart with gradient fill, animated on load.
- **OpEx Breakdown Chart** — Donut chart by B2B category (Payroll, Software, Marketing, Office, etc.) with an interactive legend.
- **Interactive 3D Glassmorphic Cards** — Click summary cards to flip them and view deeper SaaS metrics (like Monthly Averages, Margin Rates, Top Sources).

### 💳 Transactions Manager
- **Full CRUD** — Add, Edit, and Delete B2B transactions (Admin role only).
- **Real-time Search & Multi-filter** — Filter by SaaS categories, descriptions, or transaction type.
- **Empty State** — Friendly illustration shown when no results match.
- **Category Badges** — Professionally color-coded per business category (e.g., Violet for Payroll, Emerald for Legal & Compliance).

### 💡 Analytics & Insights
- **OpEx Budgets** — Dynamic progress trackers against monthly operating budgets for Marketing, Payroll, Software, and Office equipment.
- **OpEx Heatmap** — Github-style daily heatmap tracking operational expenditure intensity over the last 90 days.
- **Export** — Download all business transactions as CSV or JSON for accounting software.

### ⚡️ Command Palette (Premium UX)
Press `Cmd + K` or `Ctrl + K` anywhere in the app to open the global Command Palette.
- Provides immediate keyboard navigation to pages.
- Search transactions or jump modules globally.

### 🎭 Role-Based UI
Switch roles via the left Sidebar:

| Feature | Viewer | Admin |
|---|---|---|
| View OpEx & Revenue | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Add transactions | ❌ | ✅ |
| Edit transactions | ❌ | ✅ |
| Delete transactions | ❌ | ✅ |

### 🌙 Dark Mode & Theming
FinDash features a deeply integrated, glow-enhanced dark mode utilizing radial background gradients and translucent `backdrop-blur` classes to create a sleek, "wide-screen SaaS" feel.

## 📐 Architecture & Data Flow

- **Derived State** — Totals (Revenue, OpEx, Net Profit) are never stored in state. They are calculated on the fly with `useMemo`, ensuring perfect sync with the `transactions` array.
- **Mock API Integration** — `src/api/mockApi.js` simulates backend communication with artificial latency (600-800ms) and uses `localStorage` as the database (`findash-business-db-v1`).
- **Responsive Layout** — Desktop uses a comprehensive left Sidebar (housing branding, navigation, theme toggle, role switcher, and profile), while mobile gracefully collapses into a fixed bottom app-bar.

## 🛡 Handling Edge Cases
- **Missing Data (Empty States)**: If no transactions exist, charts gracefully fall back to empty state placeholders.
- **Async Handling**: If the user continually taps "Save", the button disables itself during the synthetic Mock API latency gap to prevent duplicate B2B transactions. Form inputs are thoroughly validated.

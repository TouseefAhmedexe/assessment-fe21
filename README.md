# FE21 - Advanced React Hooks: useMemo, useCallback, and React.memo

**Assessment:** FE21  
**Track:** Software Engineering / React JS  
**Developer:** Touseef Ahmed

---

## Task Overview

The goal of this task is to understand React performance optimization and learn how to prevent unnecessary calculations and component re-renders.

The assignment requires building an Employee Dashboard with 1,000+ employee records that demonstrates the practical use of:

- `useMemo` for memoizing expensive computed values
- `useCallback` for memoizing function references
- `React.memo` for preventing unnecessary component re-renders
- React `Profiler` API for measuring render performance

The dashboard includes search, department filtering, salary range filtering, sorting, pagination, department statistics, and a row detail modal — all built in a way that shows both the problem (unnecessary re-renders) and the solution (memoization).

---

## Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI library, hooks, Profiler API |
| Vite | 8 | Build tool and development server |
| JavaScript (ES6+) | — | Application logic |
| CSS | — | Styling (no external CSS library) |
| ESLint | — | Code linting |
| Node.js | v24.12.0 | Runtime environment |

---

## React Concepts Demonstrated

| Concept | Where Used |
|---|---|
| `useMemo` | `filtered` list in `App.jsx`, `rows` aggregation in `StatsPanel.jsx` |
| `useCallback` | `handleSort`, `handleSearch`, `handleDepartment`, `handleSalary`, `handleStatCardClick` in `App.jsx` |
| `React.memo` | `EmployeeTable`, `StatsPanel`, `RerenderDemo`, `SalaryFilter`, `Pagination` |
| `useRef` | Render count tracking in `RerenderDemo`, App render badge |
| `useEffect` | Escape key listener in `EmployeeModal` |
| `useState` | Search, department, salary range, sort, page, pageSize, selected employee |
| `React.Profiler` | Wraps `StatsPanel` and `EmployeeTable` — logs render durations to the console |

---

## File Structure

```
assessment-fe21/
├── public/
├── src/
│   ├── components/
│   │   ├── DepartmentFilter.jsx   # Controlled select for filtering by department
│   │   ├── EmployeeModal.jsx      # Detail modal opened on row click
│   │   ├── EmployeeTable.jsx      # Sortable table with dept badges, rating dots (React.memo)
│   │   ├── OptimizationNotes.jsx  # Table documenting every optimization decision
│   │   ├── Pagination.jsx         # Page controls and rows-per-page selector (React.memo)
│   │   ├── RerenderDemo.jsx       # Shows render count stays at 1 after React.memo is applied
│   │   ├── SalaryFilter.jsx       # Dual range sliders for min/max salary (React.memo)
│   │   ├── SearchBar.jsx          # Controlled text input for name search
│   │   └── StatsPanel.jsx         # Clickable dept stat cards (React.memo + useMemo)
│   ├── data/
│   │   └── generateEmployees.js   # Generates 1000 random employee records
│   ├── App.jsx                    # Root component — owns all state and memoized logic
│   ├── index.css                  # All styles (no external CSS library)
│   └── main.jsx                   # Entry point with StrictMode
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Features

- **Search** — Filter employees by name in real time
- **Department filter** — Dropdown to filter by one of 8 departments
- **Salary range filter** — Two range sliders to set a min and max salary
- **Sorting** — Click any column header to sort ascending or descending
- **Pagination** — Configurable page size (10 / 25 / 50 / 100 rows), with page navigation buttons
- **Department statistics** — Cards showing employee count, average salary, and average rating per department. Click a card to filter the table to that department
- **Row detail modal** — Click any table row to open a detail panel for that employee. Close with the ✕ button, Escape key, or clicking outside
- **App render counter** — Live badge in the header showing how many times the App component has re-rendered
- **Re-render demo** — A component wrapped in `React.memo` that proves its render count stays at 1 regardless of how often the parent re-renders
- **Optimization notes** — A table at the bottom of the page documenting which optimizations were applied and why, and which were deliberately skipped

---

## How to Run

**Prerequisites:** Node.js v16 or higher

**1. Install dependencies**
```
npm install
```

**2. Start the development server**
```
npm run dev
```

The app opens at `http://localhost:5173`

**3. Build for production**
```
npm run build
```

**4. Preview the production build**
```
npm run preview
```

---

## Viewing Profiler Output

The `React.Profiler` API wraps `StatsPanel` and `EmployeeTable`. Open the browser DevTools console while interacting with the dashboard to see render timing logs in this format:

```
[Profiler] StatsPanel — mount — 3.40ms
[Profiler] EmployeeTable — mount — 18.72ms
[Profiler] EmployeeTable — update — 1.05ms
```

The `update` duration will be much lower than `mount` once memoization kicks in and re-renders are skipped.

---

## Optimization Decisions

| Area | Tool | Useful | Reason |
|---|---|---|---|
| filtered list (filter + sort) | `useMemo` | Yes | Iterates 1000 records on every render without it |
| handleSort and other handlers | `useCallback` | Yes | Stable references needed for `React.memo` to work on child components |
| EmployeeTable | `React.memo` | Yes | Renders up to 100 rows — skips re-render when props are unchanged |
| StatsPanel | `React.memo` + `useMemo` | Yes | Aggregation loop skipped when employee list reference is unchanged |
| RerenderDemo | `React.memo` | Yes | Demonstrates the effect — counter stays at 1 |
| SalaryFilter | `React.memo` | Yes | Receives stable `onChange` from `useCallback` |
| Pagination | `React.memo` | Yes | Receives stable `onPage` / `onPageSize` callbacks |
| SearchBar | none | No | Single input element — memo overhead equals or exceeds re-render cost |
| DepartmentFilter | none | No | Eight static options — cheaper to re-render than to compare |.

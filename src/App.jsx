import { useState, useMemo, useCallback, useRef, Profiler } from 'react';
import generateEmployees from './data/generateEmployees';
import EmployeeTable from './components/EmployeeTable';
import SearchBar from './components/SearchBar';
import DepartmentFilter from './components/DepartmentFilter';
import RerenderDemo from './components/RerenderDemo';
import StatsPanel from './components/StatsPanel';
import OptimizationNotes from './components/OptimizationNotes';
import EmployeeModal from './components/EmployeeModal';
import SalaryFilter from './components/SalaryFilter';
import Pagination from './components/Pagination';

const allEmployees = generateEmployees(1000);
const SALARY_MIN = 35000;
const SALARY_MAX = 150000;

function onRenderCallback(id, phase, actualDuration) {
  console.log(`[Profiler] ${id} — ${phase} — ${actualDuration.toFixed(2)}ms`);
}

export default function App() {
  const appRenderCount = useRef(0);
  appRenderCount.current += 1;

  const [search, setSearch]           = useState('');
  const [department, setDepartment]   = useState('All');
  const [salaryRange, setSalaryRange] = useState([SALARY_MIN, SALARY_MAX]);
  const [sortKey, setSortKey]         = useState('id');
  const [sortOrder, setSortOrder]     = useState('asc');
  const [page, setPage]               = useState(1);
  const [pageSize, setPageSize]       = useState(25);
  const [selected, setSelected]       = useState(null);

  const handleSort = useCallback(
    (key) => {
      setPage(1);
      if (sortKey === key) {
        setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortOrder('asc');
      }
    },
    [sortKey]
  );

  const handleSearch = useCallback((val) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleDepartment = useCallback((val) => {
    setDepartment(val);
    setPage(1);
  }, []);

  const handleSalary = useCallback((range) => {
    setSalaryRange(range);
    setPage(1);
  }, []);

  const handleStatCardClick = useCallback((dept) => {
    setDepartment((prev) => (prev === dept ? 'All' : dept));
    setPage(1);
  }, []);

  const handlePageSize = useCallback((size) => {
    setPageSize(size);
    setPage(1);
  }, []);

  const filtered = useMemo(() => {
    return allEmployees
      .filter((emp) => {
        const matchesDept   = department === 'All' || emp.department === department;
        const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase());
        const matchesSalary = emp.salary >= salaryRange[0] && emp.salary <= salaryRange[1];
        return matchesDept && matchesSearch && matchesSalary;
      })
      .sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        if (typeof valA === 'string') {
          return sortOrder === 'asc'
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
  }, [search, department, salaryRange, sortKey, sortOrder]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>Employee Dashboard</h1>
          <span className="header-subtitle">{allEmployees.length} employees · {filtered.length} shown</span>
        </div>
        <div className="header-right">
          <div className="app-render-badge" title="App component render count">
            App renders: {appRenderCount.current}
          </div>
        </div>
      </header>

      <div className="controls">
        <SearchBar value={search} onChange={handleSearch} />
        <DepartmentFilter value={department} onChange={handleDepartment} />
        <SalaryFilter
          min={SALARY_MIN}
          max={SALARY_MAX}
          value={salaryRange}
          onChange={handleSalary}
        />
        {(search || department !== 'All' || salaryRange[0] !== SALARY_MIN || salaryRange[1] !== SALARY_MAX) && (
          <button
            className="clear-btn"
            onClick={() => {
              setSearch('');
              setDepartment('All');
              setSalaryRange([SALARY_MIN, SALARY_MAX]);
              setPage(1);
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      <p className="section-title">Department Statistics <span className="section-hint">(click a card to filter)</span></p>
      <Profiler id="StatsPanel" onRender={onRenderCallback}>
        <StatsPanel
          employees={allEmployees}
          activeDept={department}
          onDeptClick={handleStatCardClick}
        />
      </Profiler>

      <RerenderDemo />

      <Profiler id="EmployeeTable" onRender={onRenderCallback}>
        <EmployeeTable
          employees={paginated}
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={handleSort}
          onRowClick={setSelected}
        />
      </Profiler>

      <Pagination
        page={page}
        pageSize={pageSize}
        total={filtered.length}
        onPage={setPage}
        onPageSize={handlePageSize}
      />

      <OptimizationNotes />

      <EmployeeModal employee={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

import { useState } from 'react';
import generateEmployees from './data/generateEmployees';
import EmployeeTable from './components/EmployeeTable';
import SearchBar from './components/SearchBar';
import DepartmentFilter from './components/DepartmentFilter';
import RerenderDemo from './components/RerenderDemo';
import StatsPanel from './components/StatsPanel';

const allEmployees = generateEmployees(1000);

export default function App() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [sortKey, setSortKey] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  function handleSort(key) {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  }

  const filtered = allEmployees
    .filter((emp) => {
      const matchesDept = department === 'All' || emp.department === department;
      const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase());
      return matchesDept && matchesSearch;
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

  return (
    <div className="app">
      <div className="app-header">
        <h1>Employee Dashboard</h1>
        <p>Total employees: {allEmployees.length}</p>
      </div>

      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <DepartmentFilter value={department} onChange={setDepartment} />
        <span className="result-count">
          Showing {filtered.length} of {allEmployees.length} employees
        </span>
      </div>

      <p className="section-title">Department Statistics</p>
      <StatsPanel employees={filtered} />

      <RerenderDemo label="Unoptimized" />

      <EmployeeTable
        employees={filtered}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
      />
    </div>
  );
}

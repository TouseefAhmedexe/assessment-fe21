import { useState } from 'react';
import generateEmployees from './data/generateEmployees';
import EmployeeTable from './components/EmployeeTable';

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

      <div className="result-count" style={{ marginBottom: '12px' }}>
        Showing {filtered.length} of {allEmployees.length} employees
      </div>

      <EmployeeTable
        employees={filtered}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
      />
    </div>
  );
}

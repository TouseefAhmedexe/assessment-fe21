import { useState } from 'react';
import generateEmployees from './data/generateEmployees';

const allEmployees = generateEmployees(1000);

export default function App() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [sortKey, setSortKey] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  return (
    <div className="app">
      <div className="app-header">
        <h1>Employee Dashboard</h1>
        <p>Total employees: {allEmployees.length}</p>
      </div>
    </div>
  );
}

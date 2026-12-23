import { memo } from 'react';

const columns = [
  { key: 'id',             label: 'ID' },
  { key: 'name',           label: 'Name' },
  { key: 'department',     label: 'Department' },
  { key: 'position',       label: 'Position' },
  { key: 'salary',         label: 'Salary' },
  { key: 'age',            label: 'Age' },
  { key: 'yearsAtCompany', label: 'Years' },
  { key: 'rating',         label: 'Rating' },
];

function EmployeeTable({ employees, sortKey, sortOrder, onSort }) {
  function getSortIndicator(key) {
    if (sortKey !== key) return '';
    return sortOrder === 'asc' ? ' ▲' : ' ▼';
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="sortable"
                onClick={() => onSort(col.key)}
              >
                {col.label}{getSortIndicator(col.key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>${emp.salary.toLocaleString()}</td>
              <td>{emp.age}</td>
              <td>{emp.yearsAtCompany}</td>
              <td>{emp.rating.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(EmployeeTable);

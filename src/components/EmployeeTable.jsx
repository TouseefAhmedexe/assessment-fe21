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

const deptColors = {
  Engineering: '#3b82f6',
  Marketing:   '#f59e0b',
  Sales:       '#10b981',
  HR:          '#8b5cf6',
  Finance:     '#ef4444',
  Operations:  '#f97316',
  Design:      '#ec4899',
  Legal:       '#6366f1',
};

function RatingDots({ rating }) {
  const filled = Math.round(rating);
  return (
    <span className="rating-dots">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`dot ${i <= filled ? 'dot-filled' : ''}`} />
      ))}
    </span>
  );
}

function EmployeeTable({ employees, sortKey, sortOrder, onSort, onRowClick }) {
  function getSortIndicator(key) {
    if (sortKey !== key) return <span className="sort-icon sort-inactive">↕</span>;
    return (
      <span className="sort-icon sort-active">
        {sortOrder === 'asc' ? '↑' : '↓'}
      </span>
    );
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
                {col.label} {getSortIndicator(col.key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="empty-row">
                No employees match the current filters.
              </td>
            </tr>
          )}
          {employees.map((emp) => (
            <tr
              key={emp.id}
              className="data-row"
              onClick={() => onRowClick(emp)}
            >
              <td className="col-id">#{emp.id}</td>
              <td className="col-name">{emp.name}</td>
              <td>
                <span
                  className="dept-badge"
                  style={{ backgroundColor: deptColors[emp.department] }}
                >
                  {emp.department}
                </span>
              </td>
              <td>{emp.position}</td>
              <td className="col-salary">${emp.salary.toLocaleString()}</td>
              <td>{emp.age}</td>
              <td>{emp.yearsAtCompany} yr</td>
              <td>
                <RatingDots rating={emp.rating} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(EmployeeTable);

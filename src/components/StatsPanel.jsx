import { memo, useMemo } from 'react';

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

function StatsPanel({ employees, activeDept, onDeptClick }) {
  const rows = useMemo(() => {
    const stats = {};

    for (const emp of employees) {
      if (!stats[emp.department]) {
        stats[emp.department] = { count: 0, totalSalary: 0, totalRating: 0 };
      }
      stats[emp.department].count += 1;
      stats[emp.department].totalSalary += emp.salary;
      stats[emp.department].totalRating += emp.rating;
    }

    return Object.entries(stats).map(([dept, data]) => ({
      department: dept,
      count: data.count,
      avgSalary: Math.round(data.totalSalary / data.count),
      avgRating: (data.totalRating / data.count).toFixed(1),
    }));
  }, [employees]);

  if (rows.length === 0) return null;

  return (
    <div className="stats-grid">
      {rows.map((row) => {
        const color = deptColors[row.department] || '#64748b';
        const isActive = activeDept === row.department;
        return (
          <div
            key={row.department}
            className={`stat-card ${isActive ? 'stat-card-active' : ''}`}
            style={{ borderTopColor: color }}
            onClick={() => onDeptClick(row.department)}
          >
            <div className="stat-card-header">
              <span className="stat-dept-dot" style={{ backgroundColor: color }} />
              <h3>{row.department}</h3>
            </div>
            <div className="stat-row">
              <span>Employees</span>
              <span className="stat-num">{row.count}</span>
            </div>
            <div className="stat-row">
              <span>Avg Salary</span>
              <span className="stat-num">${row.avgSalary.toLocaleString()}</span>
            </div>
            <div className="stat-row">
              <span>Avg Rating</span>
              <span className="stat-num">{row.avgRating} ★</span>
            </div>
            <div className="stat-bar-track">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${Math.min(100, (row.count / 200) * 100)}%`,
                  backgroundColor: color,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default memo(StatsPanel);

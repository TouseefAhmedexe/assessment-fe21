function StatsPanel({ employees }) {
  const stats = {};

  for (const emp of employees) {
    if (!stats[emp.department]) {
      stats[emp.department] = { count: 0, totalSalary: 0, totalRating: 0 };
    }
    stats[emp.department].count += 1;
    stats[emp.department].totalSalary += emp.salary;
    stats[emp.department].totalRating += emp.rating;
  }

  const rows = Object.entries(stats).map(([dept, data]) => ({
    department: dept,
    count: data.count,
    avgSalary: Math.round(data.totalSalary / data.count),
    avgRating: (data.totalRating / data.count).toFixed(1),
  }));

  if (rows.length === 0) {
    return null;
  }

  return (
    <div className="stats-grid">
      {rows.map((row) => (
        <div key={row.department} className="stat-card">
          <h3>{row.department}</h3>
          <div className="stat-row">
            <span>Employees</span>
            <span>{row.count}</span>
          </div>
          <div className="stat-row">
            <span>Avg Salary</span>
            <span>${row.avgSalary.toLocaleString()}</span>
          </div>
          <div className="stat-row">
            <span>Avg Rating</span>
            <span>{row.avgRating}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsPanel;

const notes = [
  {
    area: 'filtered list (filter + sort)',
    tool: 'useMemo',
    useful: true,
    reason:
      'Iterates all 1000 records and sorts on every render. useMemo skips this when search, department, sortKey, and sortOrder are unchanged.',
  },
  {
    area: 'handleSort function',
    tool: 'useCallback',
    useful: true,
    reason:
      'Without useCallback a new function reference is created on every render, breaking the referential equality check inside memo(EmployeeTable).',
  },
  {
    area: 'EmployeeTable',
    tool: 'React.memo',
    useful: true,
    reason:
      'Renders up to 1000 rows. memo() skips the re-render when employees, sortKey, sortOrder, and onSort are all the same references.',
  },
  {
    area: 'StatsPanel',
    tool: 'React.memo + useMemo',
    useful: true,
    reason:
      'Loops over the filtered list to compute aggregates. memo() skips the component and useMemo skips the loop when the employees array reference is unchanged.',
  },
  {
    area: 'RerenderDemo',
    tool: 'React.memo',
    useful: true,
    reason:
      'Its label prop is a constant string. Without memo() it re-renders on every parent state change even though nothing it displays has changed.',
  },
  {
    area: 'SearchBar',
    tool: 'none',
    useful: false,
    reason:
      'Renders a single input element. The cost of a shallow comparison inside memo() would match or exceed the cost of re-rendering it.',
  },
  {
    area: 'DepartmentFilter',
    tool: 'none',
    useful: false,
    reason:
      'Renders a select with eight static options. Re-rendering it is cheaper than the overhead memo() would add.',
  },
];

function OptimizationNotes() {
  return (
    <div className="notes-box">
      <h2>Optimization Notes</h2>
      <table className="notes-table">
        <thead>
          <tr>
            <th>Area</th>
            <th>Tool Used</th>
            <th>Useful</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((row) => (
            <tr key={row.area}>
              <td>{row.area}</td>
              <td>{row.tool}</td>
              <td className={row.useful ? 'tag-yes' : 'tag-no'}>
                {row.useful ? 'Yes' : 'No'}
              </td>
              <td>{row.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OptimizationNotes;

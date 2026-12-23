import { useEffect } from 'react';

function EmployeeModal({ employee, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!employee) return null;

  const fields = [
    { label: 'Employee ID',      value: employee.id },
    { label: 'Full Name',        value: employee.name },
    { label: 'Department',       value: employee.department },
    { label: 'Position',         value: employee.position },
    { label: 'Salary',           value: `$${employee.salary.toLocaleString()}` },
    { label: 'Age',              value: employee.age },
    { label: 'Years at Company', value: employee.yearsAtCompany },
    { label: 'Rating',           value: `${employee.rating.toFixed(1)} / 5.0` },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-avatar">
            {employee.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="modal-title">
            <h2>{employee.name}</h2>
            <span>{employee.position}</span>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {fields.map((f) => (
            <div key={f.label} className="modal-field">
              <span className="modal-label">{f.label}</span>
              <span className="modal-value">{f.value}</span>
            </div>
          ))}
          <div className="modal-rating-bar">
            <span className="modal-label">Rating Bar</span>
            <div className="rating-track">
              <div
                className="rating-fill"
                style={{ width: `${(employee.rating / 5) * 100}%` }}
              />
            </div>
            <span className="rating-num">{employee.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeModal;

import { memo } from 'react';

function SalaryFilter({ min, max, value, onChange }) {
  return (
    <div className="salary-filter">
      <span className="salary-label">Salary</span>
      <div className="salary-sliders">
        <div className="slider-row">
          <span className="slider-bound">${min.toLocaleString()}</span>
          <input
            type="range"
            min={min}
            max={max}
            step={5000}
            value={value[0]}
            onChange={(e) => onChange([Number(e.target.value), value[1]])}
            className="range-input"
          />
          <span className="slider-val">${value[0].toLocaleString()}</span>
        </div>
        <div className="slider-row">
          <span className="slider-bound">${max.toLocaleString()}</span>
          <input
            type="range"
            min={min}
            max={max}
            step={5000}
            value={value[1]}
            onChange={(e) => onChange([value[0], Number(e.target.value)])}
            className="range-input"
          />
          <span className="slider-val">${value[1].toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

export default memo(SalaryFilter);

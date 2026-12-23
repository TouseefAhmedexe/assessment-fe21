import { useRef } from 'react';

function RerenderDemo({ label }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="demo-box">
      <h2>Re-render Demo (Unoptimized)</h2>
      <p>
        This component receives no props that change when you type in the search
        box or change the department filter, yet it re-renders every time the
        parent App re-renders.
      </p>
      <p>
        Type in the search box or change the filter to watch the counter go up.
      </p>
      <div className="render-counter">
        {label} render count: {renderCount.current}
      </div>
    </div>
  );
}

export default RerenderDemo;

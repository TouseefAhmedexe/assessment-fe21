import { memo, useRef } from 'react';

function RerenderDemo({ label }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="demo-box">
      <h2>Re-render Demo (Optimized with React.memo)</h2>
      <p>
        This component is now wrapped with React.memo. Its only prop is the
        string &quot;Optimized&quot;, which never changes. So it will not re-render when
        you type in the search box or change the department filter.
      </p>
      <p>
        Type in the search box or change the filter — the counter stays at 1.
      </p>
      <div className="render-counter">
        {label} render count: {renderCount.current}
      </div>
    </div>
  );
}

export default memo(RerenderDemo);

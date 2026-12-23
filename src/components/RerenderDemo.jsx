import { memo, useRef } from 'react';

function RerenderDemo() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="rerender-box">
      <div className="rerender-left">
        <span className="rerender-badge">{renderCount.current}</span>
        <div>
          <strong>React.memo Demo</strong>
          <p>
            This component is wrapped with <code>React.memo</code>. It receives
            no props that change when you search, filter, or sort, so its render
            count stays at 1 regardless of how many times the parent re-renders.
          </p>
        </div>
      </div>
      <span className="rerender-status">
        {renderCount.current === 1 ? '✓ Memoized' : '⚠ Re-rendered'}
      </span>
    </div>
  );
}

export default memo(RerenderDemo);

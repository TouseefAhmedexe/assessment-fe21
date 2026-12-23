import { memo } from 'react';

function Pagination({ page, pageSize, total, onPage, onPageSize }) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1 && total <= pageSize) return null;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <div className="page-size-picker">
        <span>Rows per page:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
          className="filter-select"
        >
          {[10, 25, 50, 100].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="page-controls">
        <button
          className="page-btn"
          onClick={() => onPage(1)}
          disabled={page === 1}
        >
          «
        </button>
        <button
          className="page-btn"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
        >
          ‹
        </button>

        {pages.map((p) => (
          <button
            key={p}
            className={`page-btn ${p === page ? 'page-btn-active' : ''}`}
            onClick={() => onPage(p)}
          >
            {p}
          </button>
        ))}

        <button
          className="page-btn"
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
        >
          ›
        </button>
        <button
          className="page-btn"
          onClick={() => onPage(totalPages)}
          disabled={page === totalPages}
        >
          »
        </button>
      </div>

      <span className="page-info">
        {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
      </span>
    </div>
  );
}

export default memo(Pagination);

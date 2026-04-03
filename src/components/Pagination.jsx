export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const pages = [];
  const delta = 2;
  const left  = Math.max(1, current - delta);
  const right = Math.min(total, current + delta);

  if (left > 1)     { pages.push(1); if (left > 2) pages.push('...'); }
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < total) { if (right < total - 1) pages.push('...'); pages.push(total); }

  return (
    <div>
      <div className="pagination">
        <button
          className="page-btn"
          onClick={() => onChange(current - 1)}
          disabled={current === 1}
          aria-label="Previous page"
        >
          ←
        </button>

        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="page-btn" style={{ opacity: 0.3, cursor: 'default' }}>…</span>
          ) : (
            <button
              key={p}
              className={`page-btn${p === current ? ' active' : ''}`}
              onClick={() => onChange(p)}
              aria-current={p === current ? 'page' : undefined}
            >
              {p}
            </button>
          )
        )}

        <button
          className="page-btn"
          onClick={() => onChange(current + 1)}
          disabled={current === total}
          aria-label="Next page"
        >
          →
        </button>
      </div>
      <p className="page-info">Page {current} of {total}</p>
    </div>
  );
}

function getPages(page, total) {
  const set = new Set([1, total, page - 1, page, page + 1]);
  const sorted = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${i}`);
    out.push(p);
  });
  return out;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Navigasi halaman">
      <button className="btn ghost" disabled={page === 1} onClick={() => onChange(page - 1)}>
        ‹ Sebelumnya
      </button>
      {getPages(page, totalPages).map((p) =>
        typeof p === 'string' ? (
          <span key={p} className="gap">…</span>
        ) : (
          <button
            key={p}
            className={`page-num ${p === page ? 'active' : ''}`}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        )
      )}
      <button className="btn ghost" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Berikutnya ›
      </button>
    </nav>
  );
}

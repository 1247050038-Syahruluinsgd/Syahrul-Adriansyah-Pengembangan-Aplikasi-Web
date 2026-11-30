const options = [
  { value: 'semua', label: 'Semua' },
  { value: 'belum', label: 'Belum selesai' },
  { value: 'selesai', label: 'Selesai' },
]

export default function FilterBar({ query, onQuery, filter, onFilter }) {
  return (
    <div className="filter" id="tugas">
      <input type="search" placeholder="Cari judul atau mata kuliah" aria-label="Cari tugas" value={query} onChange={(e) => onQuery(e.target.value)} />
      <div className="chips">
        {options.map((o) => (
          <button key={o.value} className={'chip' + (filter === o.value ? ' on' : '')} onClick={() => onFilter(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

import { useState } from 'react';
import { useProducts } from '../context/ProductsContext.jsx';
import { SORT_OPTIONS, useProductFilters } from '../hooks/useProductFilters.js';
import { formatCategory } from '../utils/format.js';
import SearchBar from '../components/SearchBar.jsx';
import SelectField from '../components/SelectField.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Pagination from '../components/Pagination.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function ProductsPage() {
  const { products, categories, loading, error, refetch } = useProducts();
  const filters = useProductFilters(products);
  const [resetKey, setResetKey] = useState(0);

  const categoryOptions = [
    { value: 'semua', label: 'Semua kategori' },
    ...categories.map((c) => ({ value: c, label: formatCategory(c) })),
  ];

  const handleReset = () => {
    filters.reset();
    setResetKey((k) => k + 1); // mengosongkan input pencarian
  };

  const handlePage = (p) => {
    filters.setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="page-title">
        <h1>Katalog Produk</h1>
        {!loading && !error && <p className="muted">{filters.total} produk ditemukan</p>}
      </div>

      <div className="toolbar">
        <SearchBar key={resetKey} value={filters.q} onSearch={filters.setQuery} />
        <SelectField label="Kategori" value={filters.kategori} options={categoryOptions} onChange={filters.setCategory} />
        <SelectField label="Urutkan" value={filters.urut} options={SORT_OPTIONS} onChange={filters.setSort} />
        {filters.hasActiveFilters && (
          <button className="btn ghost" onClick={handleReset}>Reset</button>
        )}
      </div>

      {loading && <Spinner label="Memuat produk…" />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && filters.total === 0 && (
        <EmptyState
          title="Produk tidak ditemukan"
          message="Coba kata kunci lain atau hapus filter yang aktif."
          action={<button className="btn" onClick={handleReset}>Reset filter</button>}
        />
      )}

      {!loading && !error && filters.total > 0 && (
        <>
          <ProductGrid products={filters.items} />
          <Pagination page={filters.page} totalPages={filters.totalPages} onChange={handlePage} />
        </>
      )}
    </>
  );
}

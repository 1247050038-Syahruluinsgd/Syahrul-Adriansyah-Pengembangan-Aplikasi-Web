import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function HomePage() {
  const { products, categories, loading, error, refetch } = useProducts();
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/produk?q=${encodeURIComponent(q)}` : '/produk');
  };

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Tugas 8 · React Routing & Data Fetching</p>
        <h1>Katalog Produk Interaktif</h1>
        <p className="lead">
          Jelajahi produk dari DummyJSON API dengan pencarian, filter, pengurutan, dan paginasi.
          Simpan favorit dan tulis catatan pribadi Anda.
        </p>

        <form className="hero-search" onSubmit={handleSubmit}>
          <input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Cari laptop, parfum, sepatu…"
            aria-label="Cari produk"
          />
          <button className="btn" type="submit">Cari</button>
        </form>

        {!loading && !error && (
          <ul className="stats">
            <li><strong>{products.length}</strong><span>Produk</span></li>
            <li><strong>{categories.length}</strong><span>Kategori</span></li>
          </ul>
        )}
      </section>

      <section>
        <div className="section-head">
          <h2>Rating tertinggi</h2>
          <Link to="/produk" className="link">Lihat semua →</Link>
        </div>
        {loading && <Spinner />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && <ProductGrid products={topRated} />}
      </section>
    </>
  );
}

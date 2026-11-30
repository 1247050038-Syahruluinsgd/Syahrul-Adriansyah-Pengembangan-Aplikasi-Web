import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function FavoritesPage() {
  const { products, loading, error, refetch } = useProducts();
  const { favoriteIds } = useFavorites();
  const favorites = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <>
      <div className="page-title">
        <h1>Produk Favorit</h1>
        <p className="muted">Disimpan di browser Anda</p>
      </div>

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && favorites.length === 0 && (
        <EmptyState
          title="Belum ada favorit"
          message="Tekan ikon hati pada produk untuk menyimpannya di sini."
          action={<Link to="/produk" className="btn">Jelajahi katalog</Link>}
        />
      )}
      {!loading && !error && favorites.length > 0 && <ProductGrid products={favorites} />}
    </>
  );
}

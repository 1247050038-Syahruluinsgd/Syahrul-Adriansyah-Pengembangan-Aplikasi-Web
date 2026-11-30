import { useFavorites } from '../context/FavoritesContext.jsx';

export default function FavoriteButton({ productId, withLabel = false }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'active' : ''} ${withLabel ? 'with-label' : ''}`}
      aria-pressed={active}
      aria-label={active ? 'Hapus dari favorit' : 'Tambah ke favorit'}
      onClick={(e) => {
        e.preventDefault(); // agar tidak ikut membuka link kartu
        toggleFavorite(productId);
      }}
    >
      {active ? '♥' : '♡'}
      {withLabel && <span>{active ? 'Tersimpan di favorit' : 'Simpan ke favorit'}</span>}
    </button>
  );
}

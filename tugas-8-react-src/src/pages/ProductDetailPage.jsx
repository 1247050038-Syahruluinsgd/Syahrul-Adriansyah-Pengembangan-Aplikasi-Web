import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch.js';
import { getProductById } from '../services/api.js';
import { useNotes } from '../context/NotesContext.jsx';
import { formatCategory, formatDate, formatPrice } from '../utils/format.js';
import FavoriteButton from '../components/FavoriteButton.jsx';
import NoteForm from '../components/NoteForm.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function ProductDetailPage() {
  const { id } = useParams(); // dynamic route: /produk/:id
  const { data: product, loading, error, refetch } = useFetch((signal) => getProductById(id, signal), [id]);
  const { notes, removeNote } = useNotes();
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => setActiveImage(null), [id]);

  if (loading) return <Spinner label="Memuat detail produk…" />;
  if (error) {
    return (
      <>
        <ErrorMessage message={error} onRetry={refetch} />
        <p style={{ textAlign: 'center' }}>
          <Link to="/produk" className="link">← Kembali ke katalog</Link>
        </p>
      </>
    );
  }
  if (!product) return null;

  const productNotes = notes.filter((n) => n.productId === product.id);
  const mainImage = activeImage || product.images?.[0] || product.thumbnail;
  const discounted = product.discountPercentage > 0;

  return (
    <>
      <div className="detail">
        <div className="detail-gallery">
          <div className="detail-main-img">
            <img src={mainImage} alt={product.title} />
          </div>
          {product.images?.length > 1 && (
            <div className="thumbs">
              {product.images.map((src) => (
                <button
                  key={src}
                  className={src === mainImage ? 'active' : ''}
                  onClick={() => setActiveImage(src)}
                  aria-label="Tampilkan gambar"
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="tag">{formatCategory(product.category)}</span>
          <h1>{product.title}</h1>
          {product.brand && <p className="muted">Merek: {product.brand}</p>}

          <p className="price">
            {formatPrice(product.price)}
            {discounted && <small className="discount">-{Math.round(product.discountPercentage)}%</small>}
          </p>

          <ul className="facts">
            <li><span>Rating</span><strong>★ {product.rating.toFixed(1)}</strong></li>
            <li><span>Stok</span><strong>{product.stock}</strong></li>
            <li><span>Ketersediaan</span><strong>{product.availabilityStatus || '-'}</strong></li>
          </ul>

          <p>{product.description}</p>
          <FavoriteButton productId={product.id} withLabel />
        </div>
      </div>

      <div className="detail-columns">
        <section>
          <h2>Ulasan pembeli</h2>
          {product.reviews?.length ? (
            <ul className="review-list">
              {product.reviews.map((r, i) => (
                <li key={i}>
                  <div className="review-head">
                    <strong>{r.reviewerName}</strong>
                    <span className="rating">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p>{r.comment}</p>
                  <small className="muted">{formatDate(r.date)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Belum ada ulasan untuk produk ini.</p>
          )}

          <h2>Catatan saya</h2>
          {productNotes.length === 0 ? (
            <p className="muted">Belum ada catatan. Tambahkan lewat formulir.</p>
          ) : (
            <ul className="review-list">
              {productNotes.map((n) => (
                <li key={n.id}>
                  <div className="review-head">
                    <strong>{n.name}</strong>
                    <span className="rating">{'★'.repeat(n.rating)}</span>
                  </div>
                  <p>{n.message}</p>
                  <button className="link danger" onClick={() => removeNote(n.id)}>Hapus</button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside>
          <NoteForm product={product} />
        </aside>
      </div>
    </>
  );
}

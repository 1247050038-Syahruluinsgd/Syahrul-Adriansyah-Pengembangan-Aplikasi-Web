import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';
import { formatCategory, formatPrice } from '../utils/format.js';

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link to={`/produk/${product.id}`} className="card-link">
        <div className="card-thumb">
          <img src={product.thumbnail} alt={product.title} loading="lazy" />
          <FavoriteButton productId={product.id} />
        </div>
        <div className="card-body">
          <span className="tag">{formatCategory(product.category)}</span>
          <h3>{product.title}</h3>
          <div className="card-meta">
            <strong>{formatPrice(product.price)}</strong>
            <span className="rating">★ {product.rating.toFixed(1)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { useNotes } from '../context/NotesContext.jsx';
import { formatDate } from '../utils/format.js';
import EmptyState from '../components/EmptyState.jsx';

export default function NotesPage() {
  const { notes, removeNote } = useNotes();

  return (
    <>
      <div className="page-title">
        <h1>Catatan Saya</h1>
        <p className="muted">{notes.length} catatan tersimpan di browser</p>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          title="Belum ada catatan"
          message="Buka detail produk lalu isi formulir catatan."
          action={<Link to="/produk" className="btn">Ke katalog</Link>}
        />
      ) : (
        <ul className="review-list wide">
          {notes.map((n) => (
            <li key={n.id}>
              <div className="review-head">
                <Link to={`/produk/${n.productId}`} className="link">{n.productTitle}</Link>
                <span className="rating">{'★'.repeat(n.rating)}</span>
              </div>
              <p>{n.message}</p>
              <div className="review-head">
                <small className="muted">{n.name} · {formatDate(n.createdAt)}</small>
                <button className="link danger" onClick={() => removeNote(n.id)}>Hapus</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';

export default function NotFoundPage() {
  return (
    <EmptyState
      title="404 – Halaman tidak ditemukan"
      message="Alamat yang Anda buka tidak tersedia."
      action={<Link to="/" className="btn">Kembali ke beranda</Link>}
    />
  );
}

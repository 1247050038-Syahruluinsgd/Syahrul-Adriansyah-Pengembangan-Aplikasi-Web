import { Link, Outlet, useParams } from 'react-router-dom';

// Layout bersarang untuk /produk dan /produk/:id.
export default function ProductsLayout() {
  const { id } = useParams();
  return (
    <section>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Beranda</Link>
        <span>/</span>
        {id ? <Link to="/produk">Katalog</Link> : <span className="current">Katalog</span>}
        {id && (
          <>
            <span>/</span>
            <span className="current">Detail #{id}</span>
          </>
        )}
      </nav>
      <Outlet />
    </section>
  );
}

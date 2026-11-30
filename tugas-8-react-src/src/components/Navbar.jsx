import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/produk', label: 'Katalog' },
  { to: '/favorit', label: 'Favorit' },
  { to: '/catatan', label: 'Catatan' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // LOCAL STATE: buka/tutup menu mobile
  const { favoriteIds } = useFavorites();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">T8</span>
          <span>
            <strong>Katalog Produk</strong>
            <small>Tugas 8 · React Router</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-label="Buka menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setOpen(false)}
            >
              {l.label}
              {l.to === '/favorit' && favoriteIds.length > 0 && (
                <span className="badge">{favoriteIds.length}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

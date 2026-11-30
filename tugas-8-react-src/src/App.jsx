import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import ProductsLayout from './layouts/ProductsLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Route induk: layout utama (Navbar + Footer) dengan <Outlet /> */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />

        {/* Nested route: /produk dan /produk/:id berbagi ProductsLayout */}
        <Route path="produk" element={<ProductsLayout />}>
          <Route index element={<ProductsPage />} />
          <Route path=":id" element={<ProductDetailPage />} /> {/* dynamic route */}
        </Route>

        <Route path="favorit" element={<FavoritesPage />} />
        <Route path="catatan" element={<NotesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

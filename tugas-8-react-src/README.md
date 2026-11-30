# Tugas 8 – Katalog Produk (React + Vite)

Aplikasi katalog produk yang mengambil data dari [DummyJSON](https://dummyjson.com/docs/products).

## Menjalankan
```bash
npm install
npm run dev        # pengembangan: http://localhost:5173
npm run build      # hasil build ditulis ke ../tugas-8-react
```

## Struktur folder
```
src/
├─ components/   komponen reusable (Navbar, ProductCard, SearchBar, SelectField,
│                Pagination, NoteForm, Spinner, ErrorMessage, EmptyState, ...)
├─ pages/        halaman (Home, Products, ProductDetail, Favorites, Notes, NotFound)
├─ layouts/      MainLayout & ProductsLayout (nested route)
├─ hooks/        custom hook (useFetch, useProductFilters, useDebounce, useLocalStorage)
├─ services/     api.js – seluruh pemanggilan API
├─ context/      Context API (Products, Favorites, Notes)
└─ utils/        fungsi bantu format harga/tanggal
```

## Routing (React Router v6, HashRouter)
| Path | Halaman |
|---|---|
| `/` | Beranda |
| `/produk` | Katalog (search, filter, sort, pagination) |
| `/produk/:id` | Detail produk (dynamic route) |
| `/favorit` | Produk favorit |
| `/catatan` | Semua catatan |
| `*` | 404 |

`/produk` dan `/produk/:id` adalah *nested route* di bawah `ProductsLayout`,
yang sendiri berada di dalam `MainLayout` (Navbar + Footer + `<Outlet />`).

## State management
- **Local state**: menu mobile (Navbar), gambar aktif (detail), reset key pencarian.
- **Global state (Context API)**: `ProductsContext`, `FavoritesContext`, `NotesContext`.
- **Server state**: `useFetch` (data, loading, error, refetch) untuk produk dan detail.
- **URL state**: `?q=&kategori=&urut=&hal=` melalui `useSearchParams`.
- **Form state**: `NoteForm` (controlled component + validasi).

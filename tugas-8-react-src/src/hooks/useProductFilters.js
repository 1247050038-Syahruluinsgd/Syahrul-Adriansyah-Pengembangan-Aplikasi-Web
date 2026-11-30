import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const PAGE_SIZE = 12;

export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'nama-asc', label: 'Nama A–Z' },
  { value: 'nama-desc', label: 'Nama Z–A' },
  { value: 'harga-asc', label: 'Harga terendah' },
  { value: 'harga-desc', label: 'Harga tertinggi' },
  { value: 'rating-desc', label: 'Rating tertinggi' },
];

const DEFAULTS = { q: '', kategori: 'semua', urut: 'default', hal: '1' };

// Custom hook: mengelola URL STATE (q, kategori, urut, hal) lalu
// menerapkan search -> filter -> sort -> pagination pada daftar produk.
export function useProductFilters(products) {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || DEFAULTS.q;
  const kategori = searchParams.get('kategori') || DEFAULTS.kategori;
  const urut = searchParams.get('urut') || DEFAULTS.urut;
  const requestedPage = Math.max(1, parseInt(searchParams.get('hal') || '1', 10) || 1);

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      const str = String(value);
      if (str === '' || str === DEFAULTS[key]) next.delete(key);
      else next.set(key, str);
    });
    setSearchParams(next, { replace: true });
  };

  const { items, total, totalPages, page } = useMemo(() => {
    const keyword = q.trim().toLowerCase();

    let result = (products || []).filter((p) => {
      const matchCategory = kategori === 'semua' || p.category === kategori;
      const matchKeyword =
        !keyword ||
        p.title.toLowerCase().includes(keyword) ||
        (p.brand || '').toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });

    const sorters = {
      'nama-asc': (a, b) => a.title.localeCompare(b.title),
      'nama-desc': (a, b) => b.title.localeCompare(a.title),
      'harga-asc': (a, b) => a.price - b.price,
      'harga-desc': (a, b) => b.price - a.price,
      'rating-desc': (a, b) => b.rating - a.rating,
    };
    if (sorters[urut]) result = [...result].sort(sorters[urut]);

    const totalItems = result.length;
    const pages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    const currentPage = Math.min(requestedPage, pages);
    const start = (currentPage - 1) * PAGE_SIZE;

    return {
      items: result.slice(start, start + PAGE_SIZE),
      total: totalItems,
      totalPages: pages,
      page: currentPage,
    };
  }, [products, q, kategori, urut, requestedPage]);

  return {
    q, kategori, urut, page, items, total, totalPages,
    hasActiveFilters: q !== '' || kategori !== 'semua' || urut !== 'default',
    setQuery: (value) => updateParams({ q: value, hal: 1 }),
    setCategory: (value) => updateParams({ kategori: value, hal: 1 }),
    setSort: (value) => updateParams({ urut: value, hal: 1 }),
    setPage: (value) => updateParams({ hal: value }),
    reset: () => setSearchParams({}, { replace: true }),
  };
}

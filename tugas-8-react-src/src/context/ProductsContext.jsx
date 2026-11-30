import { createContext, useContext, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { getAllProducts } from '../services/api.js';

const ProductsContext = createContext(null);

// Data produk diambil sekali, lalu dibagikan ke Beranda dan Katalog.
export function ProductsProvider({ children }) {
  const { data, loading, error, refetch } = useFetch((signal) => getAllProducts(signal), []);

  const value = useMemo(() => {
    const products = data || [];
    const categories = [...new Set(products.map((p) => p.category))].sort();
    return { products, categories, loading, error, refetch };
  }, [data, loading, error, refetch]);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts harus dipakai di dalam ProductsProvider');
  return ctx;
}

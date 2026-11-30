import { useEffect, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce.js';

// Input pencarian terkontrol dengan debounce agar URL tidak berubah di tiap ketikan.
// Ganti prop `key` dari luar untuk mengosongkan input (mis. saat reset).
export default function SearchBar({ value = '', onSearch, placeholder = 'Cari produk…' }) {
  const [text, setText] = useState(value);
  const debounced = useDebounce(text, 350);

  useEffect(() => {
    if (debounced !== value) onSearch(debounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <label className="field grow">
      <span>Cari</span>
      <input
        type="search"
        value={text}
        placeholder={placeholder}
        onChange={(e) => setText(e.target.value)}
      />
    </label>
  );
}

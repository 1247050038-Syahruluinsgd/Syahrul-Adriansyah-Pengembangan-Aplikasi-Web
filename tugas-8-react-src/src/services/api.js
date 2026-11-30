// Semua akses ke API dikumpulkan di sini (separation of concerns).
const BASE_URL = 'https://dummyjson.com';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, signal) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.', 0);
  }

  if (!response.ok) {
    const message =
      response.status === 404
        ? 'Data yang diminta tidak ditemukan.'
        : `Permintaan gagal (status ${response.status}).`;
    throw new ApiError(message, response.status);
  }
  return response.json();
}

// Mengambil seluruh produk sekaligus (limit=0), hanya field yang dibutuhkan kartu.
export async function getAllProducts(signal) {
  const fields = 'id,title,description,category,price,rating,stock,brand,thumbnail,discountPercentage';
  const data = await request(`/products?limit=0&select=${fields}`, signal);
  return data.products;
}

export function getProductById(id, signal) {
  return request(`/products/${id}`, signal);
}

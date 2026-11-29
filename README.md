Judul Versi B
Judul Versi A
# Daftar Tugas Kuliah

Aplikasi pengelola tugas kuliah (TypeScript + Vite) untuk Tugas Pertemuan 6, Pengembangan Aplikasi Web.

## Fitur
Tambah, edit, hapus tugas; status Belum Selesai/Selesai; prioritas dan tenggat; filter; statistik; responsif.

## Menjalankan
```bash
npm install
cp .env.example .env
npm run dev        # development
npm run build      # build ke folder dist
npm run preview    # coba hasil build
npm run typecheck  # cek tipe TypeScript
```

## Environment Variables
Lihat `.env.example`. Variabel `VITE_*` bersifat publik, jangan isi dengan password atau API key.

## Struktur
`src/types.ts` (interface, type alias, union) · `src/utils.ts` dan `src/storage.ts` (generics) · `src/config.ts` (env) · `src/main.ts` (logika UI)

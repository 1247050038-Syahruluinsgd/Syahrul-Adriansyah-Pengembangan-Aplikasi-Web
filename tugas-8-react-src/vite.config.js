import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' membuat semua path aset relatif, jadi aplikasi bisa dibuka
// dari sub-folder GitHub Pages (mis. /nama-repo/tugas-8-react/).
// Hasil build langsung ditulis ke folder ../tugas-8-react di repository.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../tugas-8-react',
    emptyOutDir: true,
  },
});

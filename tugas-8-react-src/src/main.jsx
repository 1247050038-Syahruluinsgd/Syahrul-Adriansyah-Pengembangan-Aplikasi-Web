import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import AppProviders from './context/AppProviders.jsx';
import './styles/global.css';

// HashRouter dipilih agar client-side routing tetap jalan di GitHub Pages
// (URL berbentuk .../#/produk/1 sehingga tidak butuh konfigurasi server).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </HashRouter>
  </React.StrictMode>
);

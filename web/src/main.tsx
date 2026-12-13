import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import 'katex/contrib/mhchem';
import './styles/index.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register 100% Offline Service Worker when hosted over HTTPS/HTTP (iPhone & iPad Safari PWA)
if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' || window.location.protocol === 'http:') &&
  window.location.hostname !== 'appassets.local' &&
  !window.kimyaIOS?.isIOS?.() &&
  !window.kimyaAndroid?.isAndroid?.()
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
      // Safe fallback if SW registration is unavailable
    });
  });
}

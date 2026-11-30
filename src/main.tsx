import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonicalLink = document.getElementById('canonical-link');
  const ogUrlMeta = document.getElementById('og-url-meta');
  if (canonicalLink instanceof HTMLLinkElement) {
    canonicalLink.href = currentUrl;
  }
  if (ogUrlMeta instanceof HTMLMetaElement) {
    ogUrlMeta.content = currentUrl;
  }
}

createRoot(document.getElementById('root')!).render(<App />);

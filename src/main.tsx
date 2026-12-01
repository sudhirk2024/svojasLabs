import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initAnalytics } from '@/services/analytics';
import { CONTACT_CONFIG, isPlaceholder } from '@/services/contact';
import './index.css';

initAnalytics();

// Surface unresolved launch content during development instead of shipping it silently.
if (import.meta.env.DEV) {
  const unresolved = [
    isPlaceholder(CONTACT_CONFIG.phoneDisplay) ? 'phone/WhatsApp number' : null,
    isPlaceholder(CONTACT_CONFIG.whatsappNumber) ? 'WhatsApp number' : null,
  ].filter((value): value is string => value !== null);

  if (unresolved.length > 0) {
    // eslint-disable-next-line no-console
    console.warn(`[config] placeholder contact details still in use: ${unresolved.join(', ')}`);
  }
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

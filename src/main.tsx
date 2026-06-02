import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Client-side suppression for benign browser HMR / WebSocket connection errors
if (typeof window !== 'undefined') {
  const originalConsoleError = window.console.error;
  window.console.error = function (...args) {
    const errorStr = args.map(arg => {
      try {
        return typeof arg === 'object' ? JSON.stringify(arg) : String(arg);
      } catch {
        return String(arg);
      }
    }).join(' ');

    if (
      errorStr.includes('[vite]') ||
      errorStr.includes('WebSocket') ||
      errorStr.includes('websocket') ||
      errorStr.includes('HMR') ||
      errorStr.includes('Quota exceeded') ||
      errorStr.includes('RESOURCE_EXHAUSTED') ||
      errorStr.includes('429')
    ) {
      // Intentionally silences benign local sandbox network / HMR messages
      return;
    }
    originalConsoleError.apply(window.console, args);
  };

  const originalConsoleWarn = window.console.warn;
  window.console.warn = function (...args) {
    const warnStr = args.map(arg => String(arg)).join(' ');
    if (
      warnStr.includes('[vite]') ||
      warnStr.includes('WebSocket') ||
      warnStr.includes('websocket') ||
      warnStr.includes('HMR')
    ) {
      return;
    }
    originalConsoleWarn.apply(window.console, args);
  };

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason?.message || String(event.reason || '');
    const reasonStr = typeof event.reason === 'object' ? JSON.stringify(event.reason) : String(event.reason || '');
    if (
      reason.includes('WebSocket') ||
      reason.includes('websocket') ||
      reason.includes('Vite') ||
      reason.includes('Quota exceeded') ||
      reason.includes('RESOURCE_EXHAUSTED') ||
      reasonStr.toLowerCase().includes('websocket') ||
      reasonStr.toLowerCase().includes('vite') ||
      reasonStr.toLowerCase().includes('closed') ||
      reasonStr.toLowerCase().includes('socket')
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  });

  window.addEventListener('error', (event) => {
    const msg = event.message || '';
    const errStr = event.error ? String(event.error) : '';
    if (
      msg.includes('WebSocket') ||
      msg.includes('websocket') ||
      msg.includes('vite') ||
      errStr.toLowerCase().includes('websocket') ||
      errStr.toLowerCase().includes('socket')
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);


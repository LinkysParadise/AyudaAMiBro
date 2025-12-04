import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { initializeApi } from './lib/api'

// Initialize API before rendering
initializeApi().catch(error => {
  console.warn('API initialization failed:', error);
  // Continue without API if initialization fails
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

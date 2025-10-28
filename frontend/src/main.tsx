/**
 * נקודת הכניסה של האפליקציה
 * =============================
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// מוודא שהאלמנט root קיים
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}

// יוצר את ה-root ומרנדר את האפליקציה
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
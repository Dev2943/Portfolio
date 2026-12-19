import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/archivo/latin-300.css';
import '@fontsource/archivo/latin-400.css';
import '@fontsource/archivo/latin-500.css';
import './styles.css';
import App from './App.jsx';

// Start fetching the motion layer in parallel with hydration
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) import('./motion/index.js').catch(() => {});

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is pre-rendered at build time, so hydrate it; in dev, render fresh.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

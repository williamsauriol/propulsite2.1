import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { activerAnalytics, choixTemoins } from './lib/mesure';

// Avant le premier rendu, sinon la première page vue ne serait pas comptée.
if (choixTemoins() === 'accepte') activerAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

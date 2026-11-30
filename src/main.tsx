import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/shell.css';
import './styles/welcome.css';
import './styles/hero.css';
import './styles/spiral.css';
import './styles/gallery.css';
import './styles/timeline.css';
import './styles/book.css';
import './styles/letter.css';
import './styles/openwhen.css';
import './styles/notes.css';
import './styles/final.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

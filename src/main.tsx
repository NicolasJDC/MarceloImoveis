import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { contarVisitas } from './utils/visitas';
import './index.css';

contarVisitas();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);


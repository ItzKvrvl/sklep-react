import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CurrencyProvider } from './context/CurrencyContext';

import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <CurrencyProvider>
    <FavoritesProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </FavoritesProvider>
  </CurrencyProvider>
);
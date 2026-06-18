import { useContext } from 'react';

import { CartContext } from '../../context/CartContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { CurrencyContext } from '../../context/CurrencyContext';

export default function Header({
  navigate
}) {
    const { cart } = useContext(CartContext);
    const { favorites } = useContext(FavoritesContext);
    const { currency, setCurrency } = useContext(CurrencyContext);

    return (
      <header>
        <h1 onClick={() => navigate('home')}>
          My Shop
        </h1>
  
        <nav>
          <button onClick={() => navigate('home')}>
            Home
          </button>
  
          <button onClick={() => navigate('products')}>
            Products
          </button>
  
          <button onClick={() => navigate('cart')}>
            Cart ({cart.length})
          </button>
  
          <button onClick={() => navigate('favorites')}>
            Favorites ({favorites.length})
          </button>
        </nav>
  
        <div>
          <button onClick={() => setCurrency('PLN')}>PLN</button>
          <button onClick={() => setCurrency('USD')}>USD</button>
        </div>
      </header>
    );
  }
import { useState, useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import useCurrency from '../../hooks/useCurrency';

export default function ProductDetail({ product, navigate }) {
  const [quantity, setQuantity] = useState(1);
  const { cart, setCart } = useContext(CartContext);
  const { favorites, setFavorites } = useContext(FavoritesContext);
  const { convertPrice, getSymbol } = useCurrency();

  const addToCart = () => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
    navigate('cart');
  };

  const toggleFavorite = () => {
    const exists = favorites.some(item => item.id === product.id);
    if (exists) {
      setFavorites(favorites.filter(item => item.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  const isFavorite = favorites.some(item => item.id === product.id);

  return (
    <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
      <div style={{ flex: '1', minWidth: '300px' }}>
        <img 
          src={product.image} 
          alt={product.title}
          style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }}
        />
      </div>

      <div style={{ flex: '1', minWidth: '300px' }}>
        <h1>{product.title}</h1>
        <p style={{ textTransform: 'lowercase' }}>{product.category}</p>
        
        <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
          {convertPrice(product.price)} {getSymbol()}
        </p>

        <p>
          ⭐ {product.rating?.rate} ({product.rating?.count} opinii)
        </p>

        <p>{product.description}</p>

        <div style={{ margin: '20px 0' }}>
          <label>Ilość: </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            style={{ width: '80px', padding: '8px' }}
          />
        </div>

        <button onClick={addToCart} style={{ padding: '12px 24px', marginRight: '10px' }}>
          Dodaj do koszyka
        </button>

        <button onClick={toggleFavorite}>
          {isFavorite ? '❤️ Usuń z ulubionych' : '🤍 Dodaj do ulubionych'}
        </button>
      </div>
    </div>
  );
}
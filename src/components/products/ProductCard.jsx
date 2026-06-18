import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import useCurrency from '../../hooks/useCurrency';

export default function ProductCard({ product, navigate }) {
  const { cart, setCart } = useContext(CartContext);
  const { favorites, setFavorites } = useContext(FavoritesContext);
  const { convertPrice, getSymbol } = useCurrency();

  const addToCart = () => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const toggleFavorite = () => {
    const exists = favorites.some(item => item.id === product.id);
    if (exists) {
      setFavorites(favorites.filter(item => item.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  return (
    <div
      onClick={() => navigate && navigate('product-detail', product.id)}
      style={{
        border: '1px solid #ddd',
        padding: '15px',
        borderRadius: '10px',
        cursor: 'pointer',
        textAlign: 'center'
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '200px',
          height: '200px',
          objectFit: 'contain'
        }}
      />

      <h3>
        {product.title.length > 50
          ? product.title.slice(0, 50) + '...'
          : product.title}
      </h3>

      <p style={{ textTransform: 'lowercase' }}>{product.category}</p>

      <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
        {convertPrice(product.price)} {getSymbol()}
      </p>

      <button 
        onClick={(e) => { e.stopPropagation(); addToCart(); }}
        style={{ margin: '5px' }}
      >
        Dodaj do koszyka
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); toggleFavorite(); }}
        style={{ margin: '5px' }}
      >
        {favorites.some(item => item.id === product.id) ? '❤️' : '🤍'}
      </button>
    </div>
  );
}
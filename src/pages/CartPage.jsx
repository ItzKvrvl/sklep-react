import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';

export default function CartPage({ navigate }) {
  const { cart, setCart } = useContext(CartContext);
  const increaseQuantity = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1
            }
          : item
      )
    );
  };

  const removeProduct = (id) => {
    setCart(
      cart.filter(item => item.id !== id)
    );
  };

  const uniqueProducts = cart.length;

  const totalItems = cart.reduce(
    (sum, item) =>
      sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div>
        <h1>Koszyk</h1>

        <p>Koszyk jest pusty.</p>

        <button
          onClick={() =>
            navigate('products')
          }
        >
          Przejdź do produktów
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Koszyk</h1>

      {cart.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onIncrease={
            increaseQuantity
          }
          onDecrease={
            decreaseQuantity
          }
          onRemove={
            removeProduct
          }
        />
      ))}

      <CartSummary
        uniqueProducts={
          uniqueProducts
        }
        totalItems={totalItems}
        totalPrice={totalPrice.toFixed(2)}
      />
    </div>
  );
}
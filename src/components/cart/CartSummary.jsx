export default function CartSummary({
    uniqueProducts,
    totalItems,
    totalPrice
  }) {
    const handleOrder = () => {
      alert('Dziękujemy za zamówienie!');
    };
  
    return (
      <div>
        <p>
          Produktów: {uniqueProducts}
        </p>
  
        <p>
          Sztuk: {totalItems}
        </p>
  
        <p>
          Razem: {totalPrice}
        </p>
  
        <button onClick={handleOrder}>
          Złóż zamówienie
        </button>
      </div>
    );
  }
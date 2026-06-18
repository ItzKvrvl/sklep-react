export default function FavoritesList({
    favorites,
    onRemove,
    onAddToCart,
    navigate
  }) {
    if (favorites.length === 0) {
      return (
        <div>
          <p>
            Brak ulubionych produktów.
          </p>
  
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
        {favorites.map(product => (
          <div key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              width="100"
            />
  
            <h3>{product.title}</h3>
  
            <button
              onClick={() =>
                onAddToCart(product)
              }
            >
              Dodaj do koszyka
            </button>
  
            <button
              onClick={() =>
                onRemove(product.id)
              }
            >
              Usuń z ulubionych
            </button>
          </div>
        ))}
      </div>
    );
  }
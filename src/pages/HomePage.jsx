import useFetch from '../hooks/useFetch';
import ProductGrid from '../components/products/ProductGrid';

export default function HomePage({ navigate }) {
  const {
    data: featuredProducts,
    loading,
    error
  } = useFetch(
    'https://fakestoreapi.com/products?limit=8'
  );

  if (loading) {
    return <p>Ładowanie...</p>;
  }

  if (error) {
    return <p>Błąd ładowania danych</p>;
  }

  return (
    <div>
      <h1>Witaj w naszym sklepie!</h1>

      <p>
        Znajdź najlepsze produkty.
      </p>

      <button
        onClick={() => navigate('products')}
      >
        Przeglądaj produkty
      </button>

      <h2>Polecane produkty</h2>

      <ProductGrid 
        products={featuredProducts || []} 
        navigate={navigate} 
      />
    </div>
  );
}
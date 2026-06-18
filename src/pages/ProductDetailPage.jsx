import useFetch from '../hooks/useFetch';
import ProductDetail from '../components/product-detail/ProductDetail';

export default function ProductDetailPage({ navigate, id }) {
  const { data: product, loading, error } = useFetch(
    `https://fakestoreapi.com/products/${id}`
  );

  if (loading) return <p>Ładowanie...</p>;
  if (error) return <p>Błąd podczas ładowania produktu</p>;
  if (!product) return <p>Produkt nie znaleziony</p>;

  return <ProductDetail product={product} navigate={navigate} />;
}
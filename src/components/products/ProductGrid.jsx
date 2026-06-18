import ProductCard from './ProductCard';

export default function ProductGrid({ products, navigate }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}
    >
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          navigate={navigate} 
        />
      ))}
    </div>
  );
}
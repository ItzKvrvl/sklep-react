import { useState } from 'react';

import useFetch from '../hooks/useFetch';

import ProductGrid from '../components/products/ProductGrid';
import CategoryFilter from '../components/products/CategoryFilter';
import SortOptions from '../components/products/SortOptions';
import Pagination from '../components/common/Pagination';
import Breadcrumbs from '../components/common/Breadcrumbs';

export default function ProductsPage({ navigate }) {
  const {
    data: products,
    loading,
    error
  } = useFetch(
    'https://fakestoreapi.com/products'
  );

  const {
    data: categories
  } = useFetch(
    'https://fakestoreapi.com/products/categories'
  );

  const [selectedCategory, setSelectedCategory] =
    useState('');

  const [sortOption, setSortOption] =
    useState('default');

  const [currentPage, setCurrentPage] =
    useState(1);

  if (loading) {
    return <p>Ładowanie...</p>;
  }

  if (error) {
    return <p>Błąd pobierania danych</p>;
  }

  let filteredProducts = [...products];

  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(
      product =>
        product.category === selectedCategory
    );
  }

  if (sortOption === 'price-asc') {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOption === 'price-desc') {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  if (sortOption === 'rating-desc') {
    filteredProducts.sort(
      (a, b) =>
        b.rating.rate - a.rating.rate
    );
  }

  const productsPerPage = 6;

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );

  return (
    <div>
      <h1>Produkty</h1>
      <Breadcrumbs
        path="Strona główna > Produkty"
      />

      {categories && (
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={(category) => {
            setSelectedCategory(category);
            setCurrentPage(1);
          }}
        />
      )}

      <SortOptions
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      <ProductGrid 
        products={currentProducts} 
        navigate={navigate} 
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
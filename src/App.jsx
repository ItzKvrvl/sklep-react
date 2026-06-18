import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import ProductDetailPage from './pages/ProductDetailPage';

import Layout from './components/common/Layout';

import { useState, useContext } from 'react';
import { CartContext } from './context/CartContext';
import { FavoritesContext } from './context/FavoritesContext';
import { CurrencyContext } from './context/CurrencyContext';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [productId, setProductId] = useState(null);

  const { cart } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);
  const { currency, setCurrency } = useContext(CurrencyContext);

  const navigate = (page, id = null) => {
    setCurrentPage(page);
    if (id) setProductId(id);
    else setProductId(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductsPage navigate={navigate} />;
      case 'cart':
        return <CartPage navigate={navigate} />;
      case 'favorites':
        return <FavoritesPage navigate={navigate} />;
      case 'product-detail':
        return <ProductDetailPage navigate={navigate} id={productId} />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <Layout
      navigate={navigate}
      currentPage={currentPage}
      cartCount={cart.length}
      favoritesCount={favorites.length}
      currency={currency}
      setCurrency={setCurrency}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;
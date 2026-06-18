import Header from './Header';
import Footer from './Footer';

export default function Layout({
  children,
  navigate,
  currentPage,
  cartCount,
  favoritesCount,
  currency,
  setCurrency
}) {
  return (
    <>
      <Header
        navigate={navigate}
        currentPage={currentPage}
        cartCount={cartCount}
        favoritesCount={favoritesCount}
        currency={currency}
        setCurrency={setCurrency}
      />

      {children}

      <Footer />
    </>
  );
}
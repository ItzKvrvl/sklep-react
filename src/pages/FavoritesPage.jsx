import { useContext } from 'react';

import { FavoritesContext } from '../context/FavoritesContext';

import FavoritesList from '../components/favorites/FavoritesList';

export default function FavoritesPage({
  navigate
}) {
  const {
    favorites,
    setFavorites
  } = useContext(FavoritesContext);

  const removeFavorite = (id) => {
    setFavorites(
      favorites.filter(
        item => item.id !== id
      )
    );
  };

  const addToCart = (product) => {
    console.log(product);
  };

  return (
    <FavoritesList
      favorites={favorites}
      onRemove={removeFavorite}
      onAddToCart={addToCart}
      navigate={navigate}
    />
  );
}
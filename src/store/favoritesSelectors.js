import { createSelector } from '@reduxjs/toolkit';
import { findProduct } from '../data/products';

function selectFavoriteIds(state) {
  return state.favorites.ids;
}

export function selectIsFavorite(state, productId) {
  return state.favorites.ids.includes(productId);
}

export const selectFavoriteProducts = createSelector([selectFavoriteIds], (ids) => ids.map(findProduct));

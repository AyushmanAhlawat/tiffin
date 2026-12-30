import { configureStore } from '@reduxjs/toolkit';
import addressReducer from './addressSlice';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import favoritesReducer from './favoritesSlice';
import filtersReducer from './filtersSlice';
import ordersReducer from './ordersSlice';
import profileReducer from './profileSlice';
import { writeSavedCart, writeSavedFavorites } from './storage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    filters: filtersReducer,
    profile: profileReducer,
    address: addressReducer,
    orders: ordersReducer,
  },
});

let savedQuantities = store.getState().cart.quantities;
let savedFavoriteIds = store.getState().favorites.ids;

store.subscribe(() => {
  const { cart, favorites } = store.getState();

  if (cart.quantities !== savedQuantities) {
    savedQuantities = cart.quantities;
    writeSavedCart(cart.quantities);
  }
  if (favorites.ids !== savedFavoriteIds) {
    savedFavoriteIds = favorites.ids;
    writeSavedFavorites(favorites.ids);
  }
});

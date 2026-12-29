import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import { writeSavedCart } from './storage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

let savedQuantities = store.getState().cart.quantities;

store.subscribe(() => {
  const { quantities } = store.getState().cart;

  if (quantities !== savedQuantities) {
    savedQuantities = quantities;
    writeSavedCart(quantities);
  }
});

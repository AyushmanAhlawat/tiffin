import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { isValidQuantity } from '../utils/validation';
import { readSavedCart } from './storage';

export const loadCart = createAsyncThunk('cart/loadCart', async () => {
  return await readSavedCart();
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { quantities: {} },
  reducers: {
    addItem(state, action) {
      const productId = action.payload;
      const nextQuantity = (state.quantities[productId] ?? 0) + 1;

      if (isValidQuantity(nextQuantity)) {
        state.quantities[productId] = nextQuantity;
      }
    },
    removeItem(state, action) {
      const productId = action.payload;
      const quantity = state.quantities[productId];

      if (quantity === undefined) return;
      if (quantity <= 1) {
        delete state.quantities[productId];
      } else {
        state.quantities[productId] = quantity - 1;
      }
    },
    emptyCart(state) {
      state.quantities = {};
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadCart.fulfilled, (state, action) => {
      state.quantities = action.payload;
    });
  },
});

export const { addItem, removeItem, emptyCart } = cartSlice.actions;
export default cartSlice.reducer;

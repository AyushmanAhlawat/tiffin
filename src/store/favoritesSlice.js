import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { findProduct } from '../data/products';
import { readSavedFavorites } from './storage';

export const loadFavorites = createAsyncThunk('favorites/loadFavorites', async () => {
  return await readSavedFavorites();
});

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { ids: [] },
  reducers: {
    toggleFavorite(state, action) {
      const productId = action.payload;
      if (!findProduct(productId)) return;

      if (state.ids.includes(productId)) {
        state.ids = state.ids.filter((id) => id !== productId);
      } else {
        state.ids.push(productId);
      }
    },
    clearFavorites(state) {
      state.ids = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadFavorites.fulfilled, (state, action) => {
      state.ids = action.payload;
    });
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

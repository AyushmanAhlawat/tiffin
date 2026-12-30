import { createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: { vegOnly: false },
  reducers: {
    setVegOnly(state, action) {
      state.vegOnly = action.payload === true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.vegOnly = false;
    });
  },
});

export const { setVegOnly } = filtersSlice.actions;
export default filtersSlice.reducer;

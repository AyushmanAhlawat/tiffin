import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cleanAddress, isValidAddress } from '../utils/validation';
import { deleteSavedAddress, readSavedAddress, writeSavedAddress } from './storage';

export const loadAddress = createAsyncThunk('address/loadAddress', async (userId) => {
  return await readSavedAddress(userId);
});

export const saveAddress = createAsyncThunk('address/saveAddress', async (address, { getState }) => {
  const cleanedAddress = cleanAddress(address);
  if (!isValidAddress(cleanedAddress)) throw new Error('Invalid address');

  await writeSavedAddress(getState().auth.user.id, cleanedAddress);
  return cleanedAddress;
});

export const removeAddress = createAsyncThunk('address/removeAddress', async (_, { getState }) => {
  await deleteSavedAddress(getState().auth.user.id);
});

const addressSlice = createSlice({
  name: 'address',
  initialState: { address: null },
  reducers: {
    clearAddress(state) {
      state.address = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadAddress.fulfilled, (state, action) => {
        state.address = action.payload;
      })
      .addCase(saveAddress.fulfilled, (state, action) => {
        state.address = action.payload;
      })
      .addCase(removeAddress.fulfilled, (state) => {
        state.address = null;
      });
  },
});

export const { clearAddress } = addressSlice.actions;
export default addressSlice.reducer;

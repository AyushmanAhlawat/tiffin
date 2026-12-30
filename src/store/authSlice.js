import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { checkOtp, requestOtp } from '../api/authApi';
import { toFriendlyError } from '../utils/errors';
import { clearAddress, loadAddress } from './addressSlice';
import { emptyCart, loadCart } from './cartSlice';
import { clearFavorites, loadFavorites } from './favoritesSlice';
import { clearOrders, loadOrders } from './ordersSlice';
import { deleteSavedUser, readSavedUser, writeSavedUser } from './storage';

function isNotBusy(_, { getState }) {
  const { status } = getState().auth;
  return status !== 'sending' && status !== 'verifying';
}

export const restoreSession = createAsyncThunk('auth/restoreSession', async (_, { dispatch }) => {
  const user = await readSavedUser();
  if (user) {
    await dispatch(loadCart());
    await dispatch(loadFavorites());
    await dispatch(loadAddress(user.id));
    await dispatch(loadOrders(user.id));
  }
  return user;
});

export const sendOtp = createAsyncThunk(
  'auth/sendOtp',
  async (details, { rejectWithValue }) => {
    try {
      await requestOtp(details);
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotBusy },
);

export const verifyOtp = createAsyncThunk(
  'auth/verifyOtp',
  async (otp, { dispatch, getState, rejectWithValue }) => {
    try {
      const user = await checkOtp({ phone: getState().auth.pending.phone, otp });
      await writeSavedUser(user);
      await dispatch(loadAddress(user.id));
      await dispatch(loadOrders(user.id));
      return user;
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotBusy },
);

export const logout = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  await deleteSavedUser();
  dispatch(emptyCart());
  dispatch(clearFavorites());
  dispatch(clearAddress());
  dispatch(clearOrders());
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { status: 'restoring', pending: null, user: null, error: null },
  reducers: {
    clearError(state) {
      state.error = null;
    },
    updateUser(state, action) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.status = action.payload ? 'loggedIn' : 'idle';
        state.user = action.payload;
      })
      .addCase(sendOtp.pending, (state, action) => {
        state.status = 'sending';
        state.pending = action.meta.arg;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state) => {
        state.status = 'otpSent';
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.payload;
      })
      .addCase(verifyOtp.pending, (state) => {
        state.status = 'verifying';
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.status = 'loggedIn';
        state.user = action.payload;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.status = 'otpSent';
        state.error = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.status = 'idle';
        state.pending = null;
        state.user = null;
        state.error = null;
      });
  },
});

export const { clearError, updateUser } = authSlice.actions;
export default authSlice.reducer;

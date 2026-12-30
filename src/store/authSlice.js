import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { checkOtp, requestOtp } from '../api/authApi';
import { emptyCart, loadCart } from './cartSlice';
import { clearFavorites, loadFavorites } from './favoritesSlice';
import { deleteSavedUser, readSavedUser, writeSavedUser } from './storage';

function toFriendlyError(error) {
  if (error.isFriendly) {
    return { message: error.message, field: error.field, code: error.code };
  }
  return { message: 'Something went wrong. Please try again.', field: null, code: null };
}

function isNotBusy(_, { getState }) {
  const { status } = getState().auth;
  return status !== 'sending' && status !== 'verifying';
}

export const restoreSession = createAsyncThunk('auth/restoreSession', async (_, { dispatch }) => {
  const user = await readSavedUser();
  if (user) {
    await dispatch(loadCart());
    await dispatch(loadFavorites());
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
  async (otp, { getState, rejectWithValue }) => {
    try {
      const user = await checkOtp({ phone: getState().auth.pending.phone, otp });
      await writeSavedUser(user);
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
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { status: 'restoring', pending: null, user: null, error: null },
  reducers: {
    clearError(state) {
      state.error = null;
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

export const { clearError } = authSlice.actions;
export default authSlice.reducer;

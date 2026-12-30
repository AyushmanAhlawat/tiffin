import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { checkPhoneChangeOtp, requestOtp, updateProfile } from '../api/authApi';
import { toFriendlyError } from '../utils/errors';
import { updateUser } from './authSlice';
import { writeSavedUser } from './storage';

const initialState = { status: 'idle', pending: null, error: null };

function isNotBusy(_, { getState }) {
  const { status } = getState().profile;
  return status !== 'saving' && status !== 'sending' && status !== 'verifying';
}

async function saveUpdatedUser(user, dispatch) {
  await writeSavedUser(user);
  dispatch(updateUser(user));
}

export const saveProfile = createAsyncThunk(
  'profile/saveProfile',
  async ({ name, email }, { dispatch, getState, rejectWithValue }) => {
    try {
      const user = await updateProfile({ id: getState().auth.user.id, name, email });
      await saveUpdatedUser(user, dispatch);
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotBusy },
);

export const sendPhoneOtp = createAsyncThunk(
  'profile/sendPhoneOtp',
  async (details, { getState, rejectWithValue }) => {
    try {
      await requestOtp({ mode: 'changePhone', id: getState().auth.user.id, ...details });
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotBusy },
);

export const verifyPhoneOtp = createAsyncThunk(
  'profile/verifyPhoneOtp',
  async (otp, { dispatch, getState, rejectWithValue }) => {
    try {
      const user = await checkPhoneChangeOtp({ phone: getState().profile.pending.phone, otp });
      await saveUpdatedUser(user, dispatch);
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotBusy },
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearProfileError(state) {
      state.error = null;
    },
    resetProfile() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveProfile.pending, (state) => {
        state.status = 'saving';
        state.error = null;
      })
      .addCase(saveProfile.fulfilled, (state) => {
        state.status = 'saved';
      })
      .addCase(saveProfile.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.payload;
      })
      .addCase(sendPhoneOtp.pending, (state, action) => {
        state.status = 'sending';
        state.pending = action.meta.arg;
        state.error = null;
      })
      .addCase(sendPhoneOtp.fulfilled, (state) => {
        state.status = 'otpSent';
      })
      .addCase(sendPhoneOtp.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.payload;
      })
      .addCase(verifyPhoneOtp.pending, (state) => {
        state.status = 'verifying';
        state.error = null;
      })
      .addCase(verifyPhoneOtp.fulfilled, (state) => {
        state.status = 'saved';
      })
      .addCase(verifyPhoneOtp.rejected, (state, action) => {
        state.status = 'otpSent';
        state.error = action.payload;
      });
  },
});

export const { clearProfileError, resetProfile } = profileSlice.actions;
export default profileSlice.reducer;

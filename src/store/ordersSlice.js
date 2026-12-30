import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { submitOrder } from '../api/orderApi';
import { friendlyError, toFriendlyError } from '../utils/errors';
import { addOrder, CASH_ON_DELIVERY, toOrderItems } from '../utils/order';
import { emptyCart } from './cartSlice';
import { readSavedOrders, writeSavedOrders } from './storage';

const initialState = { list: [], status: 'idle', error: null };

function isNotPlacing(_, { getState }) {
  return getState().orders.status !== 'placing';
}

async function saveOrders(userId, orders) {
  try {
    await writeSavedOrders(userId, orders);
  } catch {
    throw friendlyError('Could not save your order. Your cart is still here, so please try again.');
  }
}

export const loadOrders = createAsyncThunk('orders/loadOrders', async (userId) => {
  return await readSavedOrders(userId);
});

export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async ({ requestId, amount }, { dispatch, getState, rejectWithValue }) => {
    const { auth, cart, address, orders } = getState();

    try {
      const order = await submitOrder({
        requestId,
        userId: auth.user.id,
        items: toOrderItems(cart.quantities),
        address: address.address,
        paymentMethod: CASH_ON_DELIVERY,
        amount,
      });
      const list = addOrder(orders.list, order);
      await saveOrders(auth.user.id, list);
      dispatch(emptyCart());
      return { order, list };
    } catch (error) {
      return rejectWithValue(toFriendlyError(error));
    }
  },
  { condition: isNotPlacing },
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearOrderError(state) {
      state.error = null;
    },
    clearOrders() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadOrders.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(placeOrder.pending, (state) => {
        state.status = 'placing';
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'idle';
        state.list = action.payload.list;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.payload;
      });
  },
});

export const { clearOrderError, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;

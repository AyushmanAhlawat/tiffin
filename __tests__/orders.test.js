import { configureStore } from '@reduxjs/toolkit';
import { submitOrder } from '../src/api/orderApi';
import addressReducer from '../src/store/addressSlice';
import authReducer from '../src/store/authSlice';
import cartReducer from '../src/store/cartSlice';
import ordersReducer, { placeOrder } from '../src/store/ordersSlice';

jest.mock('../src/api/wait', () => ({ wait: () => Promise.resolve() }));
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const ADDRESS = { type: 'Home', house: 'Flat 402', area: 'Sector 18', landmark: '', city: 'Noida', pincode: '201301' };

function orderRequest(requestId, changes = {}) {
  return {
    requestId,
    userId: 'user-aarav',
    items: [{ productId: 'ptk-butter-chicken', quantity: 1 }],
    address: ADDRESS,
    paymentMethod: 'cod',
    amount: 261,
    ...changes,
  };
}

beforeEach(() => {
  jest.useFakeTimers({ now: new Date(2027, 0, 1) });
});

afterEach(() => {
  jest.useRealTimers();
});

test('the server works out the bill itself and saves only area and city', async () => {
  const order = await submitOrder(orderRequest('request0001'));
  expect(order.bill).toEqual({ itemTotal: 349, discount: 100, deliveryFee: 0, gst: 12, toPay: 261 });
  expect(order.id).toMatch(/^TF-[A-Z0-9]{6}$/);
  expect(order.address).toEqual({ type: 'Home', area: 'Sector 18', city: 'Noida' });
});

test('a changed total is refused so the user can check the new bill', async () => {
  await expect(submitOrder(orderRequest('request0002', { amount: 249 }))).rejects.toMatchObject({
    code: 'totalChanged',
  });
});

test('the same request id returns the same order instead of a second one', async () => {
  const first = await submitOrder(orderRequest('request0003'));
  const retry = await submitOrder(orderRequest('request0003'));
  expect(retry).toBe(first);
});

test('dishes from two restaurants are refused', async () => {
  const items = [
    { productId: 'ptk-butter-chicken', quantity: 1 },
    { productId: 'olc-margherita-pizza', quantity: 1 },
  ];
  await expect(submitOrder(orderRequest('request0004', { items }))).rejects.toThrow('one restaurant');
});

test('placing an order saves it and leaves the cart for Checkout to empty', async () => {
  const store = configureStore({
    reducer: { auth: authReducer, cart: cartReducer, address: addressReducer, orders: ordersReducer },
    preloadedState: {
      auth: { status: 'loggedIn', pending: null, user: { id: 'user-aarav' }, error: null },
      cart: { quantities: { 'ptk-butter-chicken': 1 } },
      address: { address: ADDRESS },
    },
  });

  const result = await store.dispatch(placeOrder({ requestId: 'request0005', amount: 261 }));

  expect(placeOrder.fulfilled.match(result)).toBe(true);
  expect(store.getState().orders.list).toHaveLength(1);
  expect(store.getState().cart.quantities).toEqual({ 'ptk-butter-chicken': 1 });
});

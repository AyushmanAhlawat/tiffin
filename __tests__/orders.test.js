import { submitOrder } from '../src/api/orderApi';

jest.mock('../src/api/wait', () => ({ wait: () => Promise.resolve() }));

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

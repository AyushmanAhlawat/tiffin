import cartReducer, { addItem, removeItem, replaceCart } from '../src/store/cartSlice';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const CHICKEN = 'ptk-butter-chicken';
const NAAN = 'ptk-butter-naan';
const PIZZA = 'olc-margherita-pizza';

function cartWith(quantities) {
  return { quantities };
}

test('adding a dish twice gives a quantity of 2', () => {
  const once = cartReducer(cartWith({}), addItem(CHICKEN));
  const twice = cartReducer(once, addItem(CHICKEN));
  expect(twice.quantities).toEqual({ [CHICKEN]: 2 });
});

test('dishes from the same restaurant can be added together', () => {
  const cart = cartReducer(cartWith({ [CHICKEN]: 1 }), addItem(NAAN));
  expect(cart.quantities).toEqual({ [CHICKEN]: 1, [NAAN]: 1 });
});

test('a dish from another restaurant is refused', () => {
  const cart = cartReducer(cartWith({ [CHICKEN]: 1 }), addItem(PIZZA));
  expect(cart.quantities).toEqual({ [CHICKEN]: 1 });
});

test('Replace empties the cart and adds the new dish once', () => {
  const cart = cartReducer(cartWith({ [CHICKEN]: 3, [NAAN]: 2 }), replaceCart(PIZZA));
  expect(cart.quantities).toEqual({ [PIZZA]: 1 });
});

test('removing the last one deletes the dish from the cart', () => {
  const cart = cartReducer(cartWith({ [CHICKEN]: 1 }), removeItem(CHICKEN));
  expect(cart.quantities).toEqual({});
});

test('a dish stops at 10', () => {
  const cart = cartReducer(cartWith({ [CHICKEN]: 10 }), addItem(CHICKEN));
  expect(cart.quantities[CHICKEN]).toBe(10);
});

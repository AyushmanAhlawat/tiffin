import { findProduct } from '../data/products';
import { findRestaurant } from '../data/restaurants';
import { getBill } from '../utils/bill';
import { friendlyError } from '../utils/errors';
import { CASH_ON_DELIVERY, ORDER_PLACED } from '../utils/order';
import { cleanAddress, isValidAddress, isValidQuantity, isValidUserId } from '../utils/validation';

const WAIT_MS = 1000;
const REQUEST_ID_PATTERN = /^[a-z0-9]{8,40}$/;
const ORDER_ID_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ORDER_ID_LENGTH = 6;
const SOMETHING_WRONG = 'Something went wrong. Please try again.';

const placedOrders = {};

function wait() {
  return new Promise((resolve) => setTimeout(resolve, WAIT_MS));
}

function createOrderId() {
  let code = '';
  for (let index = 0; index < ORDER_ID_LENGTH; index += 1) {
    code += ORDER_ID_LETTERS[Math.floor(Math.random() * ORDER_ID_LETTERS.length)];
  }
  return `TF-${code}`;
}

function checkRequest(requestId, userId) {
  if (typeof requestId !== 'string' || !REQUEST_ID_PATTERN.test(requestId) || !isValidUserId(userId)) {
    throw friendlyError(SOMETHING_WRONG);
  }
}

function checkItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw friendlyError('Your cart is empty. Please add a dish first.');
  }

  const products = items.map((item) => findProduct(item?.productId));
  if (products.some((product) => !product)) {
    throw friendlyError('A dish in your cart is no longer available. Please check your cart.');
  }
  if (new Set(products.map((product) => product.id)).size !== products.length) {
    throw friendlyError('The same dish is in your cart twice. Please check your cart.');
  }
  if (new Set(products.map((product) => product.restaurantId)).size !== 1) {
    throw friendlyError('All dishes must be from one restaurant. Please check your cart.');
  }
  if (!items.every((item) => isValidQuantity(item.quantity))) {
    throw friendlyError('You can order 1 to 10 of each dish. Please check your cart.');
  }

  return items.map((item, index) => ({ product: products[index], quantity: item.quantity }));
}

function checkAddress(address) {
  const cleanedAddress = cleanAddress(address);
  if (!isValidAddress(cleanedAddress)) {
    throw friendlyError('Please add a valid delivery address.');
  }
  return cleanedAddress;
}

export async function submitOrder({ requestId, userId, items, address, paymentMethod, amount }) {
  await wait();

  checkRequest(requestId, userId);
  const earlierOrder = placedOrders[requestId];
  if (earlierOrder) {
    if (earlierOrder.userId !== userId) throw friendlyError(SOMETHING_WRONG);
    return earlierOrder;
  }

  const lines = checkItems(items);
  const cleanedAddress = checkAddress(address);
  if (paymentMethod !== CASH_ON_DELIVERY) {
    throw friendlyError('Only cash on delivery is available.');
  }

  const itemTotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const bill = getBill(itemTotal, new Date());
  if (bill.toPay !== amount) {
    throw friendlyError('The total has changed. Please check it again.', null, 'totalChanged');
  }

  const order = {
    id: createOrderId(),
    userId,
    placedAt: Date.now(),
    restaurantName: findRestaurant(lines[0].product.restaurantId).name,
    items: lines.map((line) => ({ name: line.product.name, price: line.product.price, quantity: line.quantity })),
    bill,
    paymentMethod,
    status: ORDER_PLACED,
    address: { type: cleanedAddress.type, area: cleanedAddress.area, city: cleanedAddress.city },
  };
  placedOrders[requestId] = order;
  return order;
}

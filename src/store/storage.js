import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { findProduct } from '../data/products';
import { canAddToCart } from '../utils/cart';
import { CASH_ON_DELIVERY, MAX_SAVED_ORDERS, ORDER_PLACED } from '../utils/order';
import {
  ADDRESS_TYPES,
  cleanAddress,
  getAreaError,
  getCityError,
  getEmailError,
  getNameError,
  isValidAddress,
  isValidOrderId,
  isValidPhone,
  isValidQuantity,
  isValidUserId,
} from '../utils/validation';

const USER_KEY = 'tiffin.user';
const CART_KEY = 'tiffin.cart';
const FAVORITES_KEY = 'tiffin.favorites';
const ADDRESS_KEY_PREFIX = 'tiffin.address.';
const ORDERS_KEY_PREFIX = 'tiffin.orders.';
const BILL_FIELDS = ['itemTotal', 'discount', 'deliveryFee', 'gst', 'toPay'];

function isValidUser(user) {
  return (
    isValidUserId(user?.id) &&
    getNameError(user.name) === '' &&
    getEmailError(user.email) === '' &&
    isValidPhone(user.phone) &&
    user.photo === null &&
    user.method === 'phone'
  );
}

function getUserKey(prefix, userId) {
  if (!isValidUserId(userId)) throw new Error('Invalid user id');
  return `${prefix}${userId}`;
}

function isWholeAmount(value) {
  return Number.isInteger(value) && value >= 0;
}

function isValidOrderItem(item) {
  return (
    typeof item?.name === 'string' && item.name !== '' && isWholeAmount(item.price) && isValidQuantity(item.quantity)
  );
}

function isValidOrderAddress(address) {
  return (
    ADDRESS_TYPES.includes(address?.type) && getAreaError(address.area) === '' && getCityError(address.city) === ''
  );
}

function isValidOrder(order, userId) {
  return (
    isValidOrderId(order?.id) &&
    order.userId === userId &&
    isWholeAmount(order.placedAt) &&
    typeof order.restaurantName === 'string' &&
    order.restaurantName !== '' &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.items.every(isValidOrderItem) &&
    BILL_FIELDS.every((field) => isWholeAmount(order.bill?.[field])) &&
    order.paymentMethod === CASH_ON_DELIVERY &&
    order.status === ORDER_PLACED &&
    isValidOrderAddress(order.address)
  );
}

function cleanSavedCart(saved) {
  const quantities = {};
  if (saved === null || typeof saved !== 'object') return quantities;

  Object.keys(saved).forEach((productId) => {
    const product = findProduct(productId);
    if (product && isValidQuantity(saved[productId]) && canAddToCart(quantities, product)) {
      quantities[product.id] = saved[productId];
    }
  });
  return quantities;
}

function cleanSavedFavorites(saved) {
  if (!Array.isArray(saved)) return [];
  return [...new Set(saved)].filter((productId) => findProduct(productId));
}

function cleanSavedOrders(saved, userId) {
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((order) => isValidOrder(order, userId))
    .filter((order, index, orders) => orders.findIndex((item) => item.id === order.id) === index)
    .sort((first, second) => second.placedAt - first.placedAt)
    .slice(0, MAX_SAVED_ORDERS);
}

async function writeSavedValue(key, value, isEmpty) {
  try {
    if (isEmpty) {
      await AsyncStorage.removeItem(key);
    } else {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    return;
  }
}

export async function readSavedUser() {
  try {
    const user = JSON.parse(await SecureStore.getItemAsync(USER_KEY));
    return isValidUser(user) ? user : null;
  } catch {
    return null;
  }
}

export async function writeSavedUser(user) {
  await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
}

export async function deleteSavedUser() {
  await SecureStore.deleteItemAsync(USER_KEY);
}

export async function readSavedCart() {
  try {
    return cleanSavedCart(JSON.parse(await AsyncStorage.getItem(CART_KEY)));
  } catch {
    return {};
  }
}

export function writeSavedCart(quantities) {
  return writeSavedValue(CART_KEY, quantities, Object.keys(quantities).length === 0);
}

export async function readSavedFavorites() {
  try {
    return cleanSavedFavorites(JSON.parse(await AsyncStorage.getItem(FAVORITES_KEY)));
  } catch {
    return [];
  }
}

export function writeSavedFavorites(ids) {
  return writeSavedValue(FAVORITES_KEY, ids, ids.length === 0);
}

export async function readSavedAddress(userId) {
  try {
    const saved = await SecureStore.getItemAsync(getUserKey(ADDRESS_KEY_PREFIX, userId));
    const address = cleanAddress(JSON.parse(saved));
    return isValidAddress(address) ? address : null;
  } catch {
    return null;
  }
}

export async function writeSavedAddress(userId, address) {
  await SecureStore.setItemAsync(getUserKey(ADDRESS_KEY_PREFIX, userId), JSON.stringify(address));
}

export async function deleteSavedAddress(userId) {
  await SecureStore.deleteItemAsync(getUserKey(ADDRESS_KEY_PREFIX, userId));
}

export async function readSavedOrders(userId) {
  try {
    const saved = await AsyncStorage.getItem(getUserKey(ORDERS_KEY_PREFIX, userId));
    return cleanSavedOrders(JSON.parse(saved), userId);
  } catch {
    return [];
  }
}

export async function writeSavedOrders(userId, orders) {
  await AsyncStorage.setItem(getUserKey(ORDERS_KEY_PREFIX, userId), JSON.stringify(orders));
}

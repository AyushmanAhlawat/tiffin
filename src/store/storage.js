import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { findProduct } from '../data/products';
import { canAddToCart } from '../utils/cart';
import {
  cleanAddress,
  getEmailError,
  getNameError,
  isValidAddress,
  isValidPhone,
  isValidQuantity,
  isValidUserId,
} from '../utils/validation';

const USER_KEY = 'tiffin.user';
const CART_KEY = 'tiffin.cart';
const FAVORITES_KEY = 'tiffin.favorites';
const ADDRESS_KEY_PREFIX = 'tiffin.address.';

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

function getAddressKey(userId) {
  if (!isValidUserId(userId)) throw new Error('Invalid user id');
  return `${ADDRESS_KEY_PREFIX}${userId}`;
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
    const address = cleanAddress(JSON.parse(await SecureStore.getItemAsync(getAddressKey(userId))));
    return isValidAddress(address) ? address : null;
  } catch {
    return null;
  }
}

export async function writeSavedAddress(userId, address) {
  await SecureStore.setItemAsync(getAddressKey(userId), JSON.stringify(address));
}

export async function deleteSavedAddress(userId) {
  await SecureStore.deleteItemAsync(getAddressKey(userId));
}

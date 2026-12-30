import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { findProduct } from '../data/products';
import { canAddToCart } from '../utils/cart';
import { getEmailError, getNameError, isValidPhone, isValidQuantity } from '../utils/validation';

const USER_KEY = 'tiffin.user';
const CART_KEY = 'tiffin.cart';

function isValidUser(user) {
  return (
    typeof user?.id === 'string' &&
    getNameError(user.name) === '' &&
    getEmailError(user.email) === '' &&
    isValidPhone(user.phone) &&
    user.photo === null &&
    user.method === 'phone'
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

export async function writeSavedCart(quantities) {
  try {
    if (Object.keys(quantities).length === 0) {
      await AsyncStorage.removeItem(CART_KEY);
    } else {
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(quantities));
    }
  } catch {
    return;
  }
}

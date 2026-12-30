import { createSelector } from '@reduxjs/toolkit';
import products from '../data/products';
import { findRestaurant } from '../data/restaurants';
import { getBill, isOfferActive } from '../utils/bill';
import { getCartRestaurantId } from '../utils/cart';

export function selectQuantity(state, productId) {
  return state.cart.quantities[productId] ?? 0;
}

function selectQuantities(state) {
  return state.cart.quantities;
}

export function selectCartRestaurant(state) {
  return findRestaurant(getCartRestaurantId(state.cart.quantities)) ?? null;
}

export const selectCartLines = createSelector([selectQuantities], (quantities) =>
  products
    .filter((product) => quantities[product.id])
    .map((product) => ({
      product,
      quantity: quantities[product.id],
      lineTotal: product.price * quantities[product.id],
    })),
);

export function selectItemCount(state) {
  return Object.values(state.cart.quantities).reduce((sum, quantity) => sum + quantity, 0);
}

export function selectItemTotal(state) {
  return selectCartLines(state).reduce((sum, line) => sum + line.lineTotal, 0);
}

function selectIsOfferActive() {
  return isOfferActive(new Date());
}

export const selectBill = createSelector([selectItemTotal, selectIsOfferActive], (itemTotal) =>
  getBill(itemTotal, new Date()),
);

import { findProduct } from '../data/products';

export function getCartRestaurantId(quantities) {
  const firstProductId = Object.keys(quantities)[0];
  return findProduct(firstProductId)?.restaurantId ?? null;
}

export function canAddToCart(quantities, product) {
  const cartRestaurantId = getCartRestaurantId(quantities);
  return cartRestaurantId === null || cartRestaurantId === product.restaurantId;
}

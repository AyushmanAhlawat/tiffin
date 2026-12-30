export const CASH_ON_DELIVERY = 'cod';
export const ORDER_PLACED = 'Order placed';
export const MAX_SAVED_ORDERS = 50;

export function createRequestId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

export function toOrderItems(quantities) {
  return Object.keys(quantities).map((productId) => ({ productId, quantity: quantities[productId] }));
}

export function addOrder(orders, order) {
  return [order, ...orders.filter((item) => item.id !== order.id)].slice(0, MAX_SAVED_ORDERS);
}

export function getItemsSummary(items) {
  return items.map((item) => `${item.quantity} × ${item.name}`).join(', ');
}

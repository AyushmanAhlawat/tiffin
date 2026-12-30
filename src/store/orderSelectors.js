export function selectOrder(state, orderId) {
  return state.orders.list.find((order) => order.id === orderId) ?? null;
}

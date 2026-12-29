const DELIVERY_FEE = 30;
export const FREE_DELIVERY_FROM = 299;
export const GST_PERCENT = 5;

export function getBill(itemTotal) {
  const deliveryFee = itemTotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const gst = Math.round((itemTotal * GST_PERCENT) / 100);

  return { itemTotal, deliveryFee, gst, toPay: itemTotal + deliveryFee + gst };
}

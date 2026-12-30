const DELIVERY_FEE = 30;
export const FREE_DELIVERY_FROM = 299;
export const GST_PERCENT = 5;

export const OFFER = {
  percent: 40,
  maxDiscount: 100,
  minItemTotal: 199,
  lastDay: '15 January 2027',
  endsAt: new Date(2027, 0, 16),
};

export function isOfferActive(now) {
  return now < OFFER.endsAt;
}

function getDiscount(itemTotal, isOfferOn) {
  if (!isOfferOn || itemTotal < OFFER.minItemTotal) return 0;
  return Math.min(Math.round((itemTotal * OFFER.percent) / 100), OFFER.maxDiscount);
}

export function getBill(itemTotal, isOfferOn) {
  const discount = getDiscount(itemTotal, isOfferOn);
  const deliveryFee = itemTotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const gst = Math.round(((itemTotal - discount) * GST_PERCENT) / 100);

  return { itemTotal, discount, deliveryFee, gst, toPay: itemTotal - discount + deliveryFee + gst };
}

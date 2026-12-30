import { getBill, isOfferActive } from '../src/utils/bill';

test('below ₹199 there is no discount and delivery costs ₹30', () => {
  expect(getBill(149, true)).toEqual({ itemTotal: 149, discount: 0, deliveryFee: 30, gst: 7, toPay: 186 });
});

test('from ₹199 the offer takes 40% off', () => {
  expect(getBill(199, true)).toEqual({ itemTotal: 199, discount: 80, deliveryFee: 30, gst: 6, toPay: 155 });
});

test('the discount stops at ₹100', () => {
  expect(getBill(298, true).discount).toBe(100);
  expect(getBill(298, true).toPay).toBe(238);
});

test('delivery is free from ₹299', () => {
  expect(getBill(299, true)).toEqual({ itemTotal: 299, discount: 100, deliveryFee: 0, gst: 10, toPay: 209 });
});

test('when the offer is off there is no discount', () => {
  expect(getBill(299, false)).toEqual({ itemTotal: 299, discount: 0, deliveryFee: 0, gst: 15, toPay: 314 });
});

test('the offer runs until the end of 15 January 2027', () => {
  expect(isOfferActive(new Date(2027, 0, 15, 23, 59))).toBe(true);
  expect(isOfferActive(new Date(2027, 0, 16, 0, 0))).toBe(false);
});

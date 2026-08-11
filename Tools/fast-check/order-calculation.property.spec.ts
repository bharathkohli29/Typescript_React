import * as fc from 'fast-check';
import { calculateSubtotal, calculateDiscount } from '../../src/utilities/order-calculation';

console.log('[fast-check] Testing src/utilities/order-calculation.ts...');

fc.assert(
  fc.property(fc.integer({ min: 1, max: 1000 }), fc.integer({ min: 1, max: 10 }), (price, qty) => {
    const subtotal = calculateSubtotal([{ id: '1', price, quantity: qty }]);
    return subtotal === price * qty;
  })
);

fc.assert(
  fc.property(fc.integer({ min: 0, max: 10000 }), fc.integer({ min: 0, max: 100 }), (subtotal, pct) => {
    const discount = calculateDiscount(subtotal, pct);
    return discount >= 0 && discount <= subtotal;
  })
);

console.log('[fast-check] Property tests passed successfully!');

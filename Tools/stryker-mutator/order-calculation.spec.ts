import { describe, it, expect } from 'vitest';
import { calculateSubtotal, calculateDiscount, calculateTax } from '../../src/utilities/order-calculation';

describe('Stryker Mutation Target Suite: order-calculation', () => {
  it('should compute correct subtotal', () => {
    expect(calculateSubtotal([{ id: '1', price: 10, quantity: 3 }])).toBe(30);
  });

  it('should compute discount', () => {
    expect(calculateDiscount(100, 15)).toBe(15);
  });

  it('should compute tax', () => {
    expect(calculateTax(100, 0.1)).toBe(10);
  });
});

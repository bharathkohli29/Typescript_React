import { OrderItem } from '../models/product';

export function calculateSubtotal(items: OrderItem[]): number {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total;
}

export function calculateDiscount(subtotal: number, discountPct: number): number {
  if (discountPct < 0 || discountPct > 100) throw new Error('Invalid discount');
  return subtotal * (discountPct / 100);
}

export function calculateTax(amount: number, rate: number = 0.08): number {
  return amount > 0 ? amount * rate : 0;
}

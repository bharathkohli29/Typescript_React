export class PricingService {
  public static calculateTier(qty: number, price: number, tier: string): number {
    let discount = 0;
    if (qty > 100) {
      if (tier === 'GOLD') discount = 0.20;
      else discount = 0.10;
    }
    const subtotal = qty * price;
    return subtotal - (subtotal * discount);
  }
}

import { describe, expect, it } from 'vitest';
import { calculateOrderPrice, discountAmount, discountedPrice, normalizeDiscount } from './discounts';

describe('administrator discounts', () => {
  it('applies a 20% discount to an 1,800 MKD box', () => {
    expect(discountAmount(1800, 20)).toBe(360);
    expect(discountedPrice(1800, 20)).toBe(1440);
  });
  it('applies a 20% discount to a 2,250 MKD custom box', () => {
    expect(discountedPrice(2250, 20)).toBe(1800);
  });
  it('discounts every third box in the same order', () => {
    const result = calculateOrderPrice({ basePrice: 1800, quantity: 3, quantityRule: { enabled: true, every: 3, percent: 20 } });
    expect(result.quantitySavings).toBe(360);
    expect(result.total).toBe(5040);
  });
  it('discounts every third order for a signed-in customer', () => {
    const result = calculateOrderPrice({ basePrice: 1800, quantity: 1, previousOrderCount: 2, loyaltyRule: { enabled: true, every: 3, percent: 20 } });
    expect(result.loyaltyEligible).toBe(true);
    expect(result.total).toBe(1440);
  });
  it('does not apply the repeat-customer rule to guests or other order numbers', () => {
    const rule = { enabled: true, every: 3, percent: 20 };
    expect(calculateOrderPrice({ basePrice: 1800, quantity: 1, previousOrderCount: null, loyaltyRule: rule }).total).toBe(1800);
    expect(calculateOrderPrice({ basePrice: 1800, quantity: 1, previousOrderCount: 1, loyaltyRule: rule }).total).toBe(1800);
  });
  it('keeps percentages within 0 and 100', () => {
    expect(normalizeDiscount(-5)).toBe(0);
    expect(normalizeDiscount(120)).toBe(100);
  });
});

export type DiscountRule = { enabled: boolean; every: number; percent: number };

export function normalizeDiscount(percent: number): number {
  return Math.min(100, Math.max(0, Math.round(percent) || 0));
}

export function discountAmount(price: number, percent: number): number {
  return Math.round(Math.max(0, Math.round(price)) * normalizeDiscount(percent) / 100);
}

export function discountedPrice(price: number, percent: number): number {
  return Math.max(0, Math.round(price)) - discountAmount(price, percent);
}

const normalizeEvery = (every: number) => Math.max(2, Math.round(every) || 2);

export function calculateOrderPrice(input: {
  basePrice: number;
  baseDiscountPercent?: number;
  quantity: number;
  quantityRule?: DiscountRule | undefined;
  loyaltyRule?: DiscountRule | undefined;
  previousOrderCount?: number | null;
}) {
  const quantity = Math.min(100, Math.max(1, Math.round(input.quantity) || 1));
  const basePrice = Math.max(0, Math.round(input.basePrice));
  const unitPrice = discountedPrice(basePrice, input.baseDiscountPercent ?? 0);
  const listTotal = basePrice * quantity;
  const standardSavings = (basePrice - unitPrice) * quantity;
  const quantityRule = input.quantityRule;
  const discountedUnits = quantityRule?.enabled ? Math.floor(quantity / normalizeEvery(quantityRule.every)) : 0;
  const quantitySavings = discountedUnits * discountAmount(unitPrice, quantityRule?.percent ?? 0);
  const afterQuantity = unitPrice * quantity - quantitySavings;
  const loyaltyRule = input.loyaltyRule;
  const loyaltyEligible = Boolean(loyaltyRule?.enabled && input.previousOrderCount != null && (Math.max(0, input.previousOrderCount) + 1) % normalizeEvery(loyaltyRule.every) === 0);
  const loyaltySavings = loyaltyEligible ? discountAmount(afterQuantity, loyaltyRule!.percent) : 0;
  const total = afterQuantity - loyaltySavings;
  const saved = standardSavings + quantitySavings + loyaltySavings;
  return {
    quantity,
    unitPrice,
    listTotal,
    standardSavings,
    quantitySavings,
    loyaltySavings,
    loyaltyEligible,
    total,
    discountAmount: saved,
    discountPercent: listTotal ? Math.round(saved / listTotal * 100) : 0,
  };
}

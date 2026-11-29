import { describe, it, expect } from 'vitest';
import { orderFieldsSchema, pickupAddressSchema, canEditPickupAddress } from './order-validation';
const fields = { customer_name: 'Gift customer', phone: '070123456', email: '', delivery_date: '', gift_message: '', notes: '' };
describe('pickup and delivery', () => {
  it('allows pickup without a customer delivery address', () => {
    expect(orderFieldsSchema.safeParse({ ...fields, fulfillment: 'pickup', address: '' }).success).toBe(true);
  });
  it('requires an address for delivery', () => {
    expect(orderFieldsSchema.safeParse({ ...fields, fulfillment: 'delivery', address: '' }).success).toBe(false);
    expect(orderFieldsSchema.safeParse({ ...fields, fulfillment: 'delivery', address: 'Example Street 10' }).success).toBe(true);
  });
  it('only administrators can edit pickup settings', () => {
    expect(canEditPickupAddress('admin')).toBe(true);
    expect(canEditPickupAddress('user')).toBe(false);
    expect(canEditPickupAddress(null)).toBe(false);
  });
  it('accepts an administrator configured pickup address', () => {
    expect(pickupAddressSchema.parse('  Example Street 10  ')).toBe('Example Street 10');
    expect(pickupAddressSchema.safeParse('a'.repeat(301)).success).toBe(false);
  });
});

import { describe, it, expect } from 'vitest';
import { orderFieldsSchema, pickupAddressSchema, canEditPickupAddress, formatPhoneNumber, emailsMatch } from './order-validation';
const fields = { customer_name: 'Gift customer', phone: '070123456', email: 'customer@example.com', delivery_date: '', gift_message: '', notes: '' };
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
  it('adds a space after every three phone digits', () => {
    expect(formatPhoneNumber('070123456')).toBe('070 123 456');
    expect(formatPhoneNumber('+38970123456')).toBe('+389 701 234 56');
  });
  it('requires a customer email address', () => {
    expect(orderFieldsSchema.safeParse({ ...fields, fulfillment: 'pickup', address: '', email: '' }).success).toBe(false);
  });
  it('allows an order when the admin has hidden the date calendar', () => {
    const withoutDate: Record<string, string> = { ...fields };
    delete withoutDate["delivery_date"];
    expect(orderFieldsSchema.safeParse({ ...withoutDate, fulfillment: 'pickup', address: '' }).success).toBe(true);
  });
  it('requires guest email confirmation to match, ignoring letter case', () => {
    expect(emailsMatch('Customer@Example.com', 'customer@example.com')).toBe(true);
    expect(emailsMatch('customer@example.com', 'other@example.com')).toBe(false);
    expect(emailsMatch('', '')).toBe(false);
  });
});

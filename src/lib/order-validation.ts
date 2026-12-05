import { z } from 'zod';

export const pickupAddressSchema = z.string().trim().max(300);
export function canEditPickupAddress(role: string | null): boolean { return role === 'admin'; }
export function formatPhoneNumber(value: string): string {
  const prefix = value.trimStart().startsWith('+') ? '+' : '';
  const digits = value.replace(/\D/g, '');
  return prefix + digits.replace(/(\d{3})(?=\d)/g, '$1 ');
}
export function emailsMatch(email: string, confirmation: string): boolean {
  const normalized = email.trim().toLowerCase();
  return normalized.length > 0 && normalized === confirmation.trim().toLowerCase();
}
export const orderFieldsSchema = z.object({
  fulfillment: z.enum(['delivery', 'pickup']),
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255),
  address: z.string().trim().max(300),
  delivery_date: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/).optional().default(''),
  gift_message: z.string().trim().max(500),
  notes: z.string().trim().max(1000),
}).refine(d => d.fulfillment === 'pickup' || d.address.length >= 4, { path: ['address'], message: 'Delivery address required' });

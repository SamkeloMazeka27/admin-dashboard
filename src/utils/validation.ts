// src/utils/validation.ts
import { z } from 'zod';

// Login Schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Register Schema
export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  address: z.string().optional().default(''),
  phone: z.string().optional().default(''),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Profile Schema with all fields as strings (using empty string as default)
export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  address: z.string().default(''),
  phone: z.string().default(''),
  currentPassword: z.string().default(''),
  newPassword: z.string().default(''),
});

// Checkout Schema
export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  paymentMethod: z.enum(['card', 'paypal', 'cash']),
});

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;

// Now ProfileFormData is:
// {
//   name: string;
//   email: string;
//   address: string;        // Always string (defaults to '')
//   phone: string;          // Always string (defaults to '')
//   currentPassword: string; // Always string (defaults to '')
//   newPassword: string;     // Always string (defaults to '')
// }
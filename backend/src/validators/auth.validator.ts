import { z } from 'zod';

const phoneRegex = /^(\+92|0)?3[0-9]{9}$/;

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Name must be at least 3 characters').max(100),
    phone: z.string().regex(phoneRegex, 'Enter a valid Pakistani phone number'),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    password: z
      .string()
      .min(8, 'Min 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Must contain at least one number'),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    identifier: z.string().min(1, 'Phone or email required'),
    password: z.string().min(1, 'Password required'),
  }),
});

export const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(1).optional(),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    identifier: z.string().min(1, 'Phone or email required'),
  }),
});

export const verifyOTPSchema = z.object({
  body: z.object({
    phone: z.string(),
    otp: z.string().length(6, 'OTP must be 6 digits'),
  }),
});

export const resetPasswordSchema = z.object({
  body: z
    .object({
      phone: z.string(),
      otp: z.string().length(6),
      newPassword: z
        .string()
        .min(8, 'Min 8 characters')
        .regex(/[A-Z]/, 'Must contain uppercase')
        .regex(/[0-9]/, 'Must contain number'),
      confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: "Passwords don't match",
      path: ['confirmPassword'],
    }),
});

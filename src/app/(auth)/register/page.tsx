'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import AuthLayout from '@/components/auth/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Register Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const registerSchema = z
  .object({
    name: z.string().min(3, 'Full name required'),
    phone: z.string().regex(/^3[0-9]{9}$/, 'Enter valid number (e.g. 3001234567)'),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    password: z
      .string()
      .min(8, 'Min 8 characters')
      .regex(/[A-Z]/, 'Must have an uppercase letter')
      .regex(/[0-9]/, 'Must have a number'),
    confirm: z.string(),
    terms: z.boolean().refine((v) => v === true, 'You must accept terms'),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ['confirm'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

/* ─── Password strength calculator ─── */
function getStrength(password: string): {
  label: string;
  color: string;
  width: string;
} {
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const len = password.length;

  if (len === 0) return { label: '', color: 'bg-gray-200', width: '0%' };
  if (len < 6 || (!hasUpper && !hasNumber))
    return { label: 'Weak', color: 'bg-feedback-error', width: '25%' };
  if (len < 8 || !hasUpper || !hasNumber)
    return { label: 'Fair', color: 'bg-brand-orange', width: '50%' };
  if (len >= 8 && hasUpper && hasNumber && !hasSpecial)
    return { label: 'Strong', color: 'bg-brand-amber', width: '75%' };
  return { label: 'Very Strong', color: 'bg-feedback-success', width: '100%' };
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [termsChecked, setTermsChecked] = useState(false);
  const [passwordVal, setPasswordVal] = useState('');
  const registerUser = useAuthStore((s) => s.register);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  const strength = getStrength(passwordVal);

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setApiError('');
    try {
      await registerUser({
        name: data.name,
        phone: '0' + data.phone,
        email: data.email || undefined,
        password: data.password,
      });
      router.push('/account');
    } catch (err: any) {
      setApiError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join thousands of happy customers">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {apiError && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-[14px]">
            {apiError}
          </div>
        )}
        <Input
          label="Full Name"
          placeholder="Ali Hassan"
          {...register('name')}
          error={errors.name?.message}
        />

        <Input
          label="Phone Number"
          placeholder="3XX-XXXXXXX"
          iconPrefix="+92"
          {...register('phone')}
          error={errors.phone?.message}
        />

        <Input
          label="Email (Optional)"
          placeholder="ali@example.com (optional)"
          type="email"
          {...register('email')}
          error={errors.email?.message}
        />

        {/* Password + strength */}
        <div>
          <Input
            label="Password"
            placeholder="Min 8 chars, 1 uppercase, 1 number"
            type={showPassword ? 'text' : 'password'}
            {...register('password', {
              onChange: (e) => setPasswordVal(e.target.value),
            })}
            error={errors.password?.message}
            suffix={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-brand-gray hover:text-brand-black transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />
          {/* Strength bar */}
          {passwordVal.length > 0 && (
            <div className="mt-2">
              <div className="bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${strength.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: strength.width }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <p
                className={`text-[12px] font-medium mt-1 ${
                  strength.label === 'Weak'
                    ? 'text-feedback-error'
                    : strength.label === 'Fair'
                    ? 'text-brand-orange'
                    : strength.label === 'Strong'
                    ? 'text-brand-amber'
                    : 'text-feedback-success'
                }`}
              >
                {strength.label}
              </p>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          placeholder="Repeat your password"
          type={showConfirm ? 'text' : 'password'}
          {...register('confirm')}
          error={errors.confirm?.message}
          suffix={
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="text-brand-gray hover:text-brand-black transition-colors"
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        {/* Terms checkbox */}
        <div>
          <label htmlFor="terms" className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              id="terms"
              className="hidden"
              {...register('terms')}
              onChange={(e) => {
                setTermsChecked(e.target.checked);
                setValue('terms', e.target.checked, { shouldValidate: true });
              }}
            />
            <div
              className={`w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                termsChecked
                  ? 'border-brand-orange bg-brand-orange'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {termsChecked && <CheckCircle2 size={12} className="text-white" />}
            </div>
            <span className="text-[13px] text-brand-gray leading-[1.5]">
              I agree to the{' '}
              <Link href="/terms" className="text-brand-orange hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-brand-orange hover:underline">
                Privacy Policy
              </Link>
            </span>
          </label>
          {errors.terms && (
            <p className="text-[12px] text-feedback-error mt-1">{errors.terms.message}</p>
          )}
        </div>

        <Button type="submit" variant="primary" size="xl" fullWidth loading={loading} className="mt-2">
          Create Account
        </Button>
      </form>

      <p className="text-center mt-5 text-[14px] text-brand-gray">
        Already have an account?{' '}
        <Link href="/login" className="text-brand-orange font-semibold hover:underline">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}

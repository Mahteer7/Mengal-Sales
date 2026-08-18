'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { api } from '@/lib/api';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Forgot Password Page — 3-step flow
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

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

export default function ForgotPasswordPage() {
  const router = useRouter();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const strength = getStrength(newPassword);

  /* ── Step 1: Send code ── */
  const handleSendCode = async () => {
    if (!identifier.trim()) return;
    setLoading(true);
    setApiError('');
    try {
      await api.post('/auth/forgot-password', { identifier });
      setStep(2);
    } catch (err: any) {
      setApiError(err.message || 'Failed to send code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Step 2: OTP handling ── */
  const handleOtpChange = useCallback(
    (idx: number, value: string) => {
      if (value.length > 1) {
        // Handle paste
        const digits = value.replace(/\D/g, '').slice(0, 6);
        const newOtp = [...otp];
        digits.split('').forEach((d, i) => {
          if (idx + i < 6) newOtp[idx + i] = d;
        });
        setOtp(newOtp);
        const nextIdx = Math.min(idx + digits.length, 5);
        otpRefs.current[nextIdx]?.focus();
        return;
      }
      if (!/^\d?$/.test(value)) return;
      const newOtp = [...otp];
      newOtp[idx] = value;
      setOtp(newOtp);
      if (value && idx < 5) otpRefs.current[idx + 1]?.focus();
    },
    [otp]
  );

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (otp[idx]) {
        const newOtp = [...otp];
        newOtp[idx] = '';
        setOtp(newOtp);
      } else if (idx > 0) {
        otpRefs.current[idx - 1]?.focus();
      }
    }
  };

  const handleVerifyOtp = () => {
    const code = otp.join('');
    if (code.length !== 6) {
      triggerOtpError();
      return;
    }
    // Move to step 3 — OTP will be verified when password is submitted
    setStep(3);
  };

  const triggerOtpError = () => {
    setOtpError(true);
    setTimeout(() => setOtpError(false), 1000);
  };

  /* ── Step 3: Reset ── */
  const handleReset = async () => {
    if (!newPassword || newPassword !== confirmPassword) return;
    setLoading(true);
    setApiError('');
    try {
      await api.post('/auth/reset-password', {
        phone: identifier,
        otp: otp.join(''),
        newPassword,
        confirmPassword,
      });
      toast.success('Password reset! Please sign in.');
      router.push('/login');
    } catch (err: any) {
      setApiError(err.message || 'Reset failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stepVariants = {
    initial: { x: 40, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -40, opacity: 0 },
  };

  return (
    <AuthLayout title="Reset Password" subtitle="We'll send you a verification code">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <p className="text-[14px] leading-[1.6] text-brand-gray mb-5">
              Enter your registered phone number or email address and we&apos;ll send you a
              6-digit verification code.
            </p>
            {apiError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-[14px] mb-4">
                {apiError}
              </div>
            )}
            <Input
              label="Phone or Email"
              placeholder="03XX-XXXXXXX or email@example.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <Button
              variant="primary"
              size="xl"
              fullWidth
              loading={loading}
              onClick={handleSendCode}
              className="mt-4"
            >
              Send Verification Code
            </Button>
            <div className="mt-4 text-center">
              <Link
                href="/login"
                className="text-[14px] text-brand-orange hover:underline"
              >
                ← Back to Login
              </Link>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <p className="text-[14px] leading-[1.6] text-brand-gray mb-5">
              Enter the 6-digit code sent to{' '}
              <span className="font-semibold text-brand-black">{identifier}</span>
            </p>

            {/* OTP Boxes */}
            <motion.div
              className="flex gap-2 justify-center"
              animate={otpError ? { x: [0, -8, 8, -8, 8, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              {otp.map((digit, idx) => (
                <motion.input
                  key={idx}
                  ref={(el) => { otpRefs.current[idx] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  onPaste={(e) => {
                    e.preventDefault();
                    handleOtpChange(idx, e.clipboardData.getData('text'));
                  }}
                  animate={digit ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={{ duration: 0.2, type: 'spring', bounce: 0.5 }}
                  className={`w-10 h-12 text-center rounded-lg border-2 font-heading font-bold text-[22px] text-brand-black outline-none focus:ring-2 transition-colors ${
                    otpError
                      ? 'border-feedback-error focus:border-feedback-error focus:ring-feedback-error/20'
                      : digit
                      ? 'border-brand-orange bg-orange-50 focus:border-brand-orange focus:ring-brand-orange/20'
                      : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                  }`}
                />
              ))}
            </motion.div>

            {otpError && (
              <p className="text-[12px] text-feedback-error text-center mt-2">
                Please enter a valid 6-digit code
              </p>
            )}

            <Button
              variant="primary"
              size="xl"
              fullWidth
              onClick={handleVerifyOtp}
              className="mt-6"
            >
              Verify Code
            </Button>

            <button
              onClick={async () => {
                try {
                  await api.post('/auth/forgot-password', { identifier });
                  toast.success('Code resent!');
                } catch {
                  toast.error('Failed to resend. Try again.');
                }
              }}
              className="block text-center text-[14px] text-brand-orange hover:underline mt-3 w-full"
            >
              Didn&apos;t receive the code? Resend
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <p className="text-[14px] leading-[1.6] text-brand-gray mb-5">
              Create a new password for your account
            </p>

            {/* New Password */}
            <div className="mb-4">
              <Input
                label="New Password"
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                suffix={
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="text-brand-gray hover:text-brand-black transition-colors"
                  >
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />
              {/* Strength bar */}
              {newPassword.length > 0 && (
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
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={
                confirmPassword && newPassword !== confirmPassword
                  ? "Passwords don't match"
                  : undefined
              }
              suffix={
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="text-brand-gray hover:text-brand-black transition-colors"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            <Button
              variant="primary"
              size="xl"
              fullWidth
              loading={loading}
              onClick={handleReset}
              disabled={!newPassword || newPassword !== confirmPassword}
              className="mt-4"
            >
              Reset Password
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}

import bcrypt from 'bcryptjs';
import { prisma } from '../config/db';
import { redis } from '../config/redis';
import { generateAccessToken, generateRefreshToken } from '../utils/generateToken';
import { AppError } from '../middleware/errorHandler';

/* ── Helpers ── */
export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/\s|-/g, '');
  if (cleaned.startsWith('03')) return '+92' + cleaned.slice(1);
  if (cleaned.startsWith('923')) return '+' + cleaned;
  if (cleaned.startsWith('+923')) return cleaned;
  return cleaned;
}

function sanitizeUser(user: Record<string, unknown>) {
  const { passwordHash, ...safe } = user;
  return safe;
}

/* ── Register ── */
export async function registerUser(data: {
  name: string;
  phone: string;
  email?: string;
  password: string;
}) {
  const phone = normalizePhone(data.phone);

  const existingPhone = await prisma.user.findUnique({ where: { phone } });
  if (existingPhone) throw new AppError('Phone number already registered', 409);

  if (data.email) {
    const existingEmail = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });
    if (existingEmail) throw new AppError('Email already registered', 409);
  }

  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await prisma.user.create({
    data: {
      name: data.name,
      phone,
      email: data.email?.toLowerCase() || null,
      passwordHash,
    },
  });

  return sanitizeUser(user as unknown as Record<string, unknown>);
}

/* ── Login ── */
export async function loginUser(identifier: string, password: string) {
  const normalized = normalizePhone(identifier);

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { phone: normalized },
        { email: identifier.toLowerCase() },
      ],
    },
  });

  if (!user) throw new AppError('Invalid credentials', 401);
  if (!user.isActive) throw new AppError('Account deactivated', 403);

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new AppError('Invalid credentials', 401);

  const accessToken = generateAccessToken(user.id, user.role);
  const refreshToken = generateRefreshToken(user.id);

  // Save refresh token
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id, expiresAt },
  });

  return {
    user: sanitizeUser(user as unknown as Record<string, unknown>),
    accessToken,
    refreshToken,
  };
}

/* ── Refresh ── */
export async function refreshAccessToken(token: string) {
  const { verifyRefreshToken } = await import('../utils/generateToken');
  const payload = verifyRefreshToken(token);
  if (!payload) throw new AppError('Invalid refresh token', 401);

  const stored = await prisma.refreshToken.findUnique({ where: { token } });
  if (!stored || stored.expiresAt < new Date()) {
    if (stored) await prisma.refreshToken.delete({ where: { id: stored.id } });
    throw new AppError('Refresh token expired', 401);
  }

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user || !user.isActive) throw new AppError('Account not found', 401);

  // Rotate tokens
  await prisma.refreshToken.delete({ where: { id: stored.id } });

  const accessToken = generateAccessToken(user.id, user.role);
  const newRefreshToken = generateRefreshToken(user.id);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({
    data: { token: newRefreshToken, userId: user.id, expiresAt },
  });

  return { accessToken, refreshToken: newRefreshToken };
}

/* ── Logout ── */
export async function logoutUser(accessToken?: string, refreshToken?: string) {
  // Blacklist access token in Redis (15 min TTL)
  if (accessToken) {
    try {
      await redis.setex('blacklist:' + accessToken, 900, '1');
    } catch {
      // Redis down — graceful degradation
    }
  }
  // Delete refresh token from DB
  if (refreshToken) {
    try {
      await prisma.refreshToken.delete({ where: { token: refreshToken } });
    } catch {
      // Token might not exist
    }
  }
}

/* ── Send OTP ── */
export async function sendOTP(identifier: string) {
  const normalized = normalizePhone(identifier);
  const user = await prisma.user.findFirst({
    where: { OR: [{ phone: normalized }, { email: identifier.toLowerCase() }] },
  });
  if (!user) throw new AppError('No account found with this phone/email', 404);

  // Generate 6-digit OTP
  const otpCode = String(Math.floor(100000 + Math.random() * 900000));
  const hashedOTP = await bcrypt.hash(otpCode, 10);

  // Save OTP (expires in 10 minutes)
  const expiresAt = new Date();
  expiresAt.setMinutes(expiresAt.getMinutes() + 10);
  await prisma.oTP.create({
    data: { phone: user.phone, code: hashedOTP, expiresAt },
  });

  // In development, log OTP; in production, send via Twilio
  if (process.env.NODE_ENV === 'development') {
    console.log(`📱 OTP for ${user.phone}: ${otpCode}`);
  } else {
    try {
      const { twilioClient } = await import('../config/sms');
      await twilioClient.messages.create({
        body: `Your Mengal Sales verification code: ${otpCode}. Valid for 10 minutes.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: user.phone,
      });
    } catch (err) {
      console.error('SMS send failed:', err);
      // Don't throw — OTP is saved, user can retry
    }
  }
}

/* ── Verify OTP & Reset Password ── */
export async function verifyOTPAndReset(phone: string, otp: string, newPassword: string) {
  const normalized = normalizePhone(phone);

  // Find latest unused OTP
  const stored = await prisma.oTP.findFirst({
    where: { phone: normalized, used: false },
    orderBy: { createdAt: 'desc' },
  });

  if (!stored) throw new AppError('OTP not found or already used', 400);
  if (stored.expiresAt < new Date()) throw new AppError('OTP has expired', 400);

  const valid = await bcrypt.compare(otp, stored.code);
  if (!valid) throw new AppError('Invalid OTP', 400);

  // Mark used
  await prisma.oTP.update({ where: { id: stored.id }, data: { used: true } });

  // Update password
  const passwordHash = await bcrypt.hash(newPassword, 12);
  const user = await prisma.user.findUnique({ where: { phone: normalized } });
  if (!user) throw new AppError('User not found', 404);

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash },
  });

  // Invalidate all refresh tokens
  await prisma.refreshToken.deleteMany({ where: { userId: user.id } });
}
import { Request, Response } from 'express';
import { prisma } from '../config/db';
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  sendOTP,
  verifyOTPAndReset,
} from '../services/auth.service';
import { sendSuccess, sendCreated } from '../utils/apiResponse';

/* ── Cookie helper ── */
function setTokenCookies(res: Response, accessToken: string, refreshToken: string) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 min
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
}

function extractTokenFromHeader(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (header?.startsWith('Bearer ')) return header.split(' ')[1];
  return req.cookies?.accessToken;
}

/* ── Controllers ── */
export async function register(req: Request, res: Response) {
  const user = await registerUser(req.body);
  const { accessToken, refreshToken } = await loginUser(req.body.phone, req.body.password);
  setTokenCookies(res, accessToken, refreshToken);
  return sendCreated(res, { user, accessToken, refreshToken }, 'Account created successfully');
}

export async function login(req: Request, res: Response) {
  const { user, accessToken, refreshToken } = await loginUser(
    req.body.identifier,
    req.body.password
  );
  setTokenCookies(res, accessToken, refreshToken);
  return sendSuccess(res, { user, accessToken, refreshToken }, 'Login successful');
}

export async function refresh(req: Request, res: Response) {
  const token = req.cookies?.refreshToken || req.body.refreshToken;
  const tokens = await refreshAccessToken(token);
  setTokenCookies(res, tokens.accessToken, tokens.refreshToken);
  return sendSuccess(res, tokens, 'Token refreshed');
}

export async function logout(req: Request, res: Response) {
  const accessToken = extractTokenFromHeader(req);
  const refreshToken = req.cookies?.refreshToken;
  await logoutUser(accessToken, refreshToken);
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  return sendSuccess(res, null, 'Logged out successfully');
}

export async function getMe(req: Request, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
  });
  return sendSuccess(res, { user });
}

export async function forgotPassword(req: Request, res: Response) {
  await sendOTP(req.body.identifier);
  return sendSuccess(res, null, 'OTP sent to your phone number');
}

export async function resetPassword(req: Request, res: Response) {
  const { phone, otp, newPassword } = req.body;
  await verifyOTPAndReset(phone, otp, newPassword);
  return sendSuccess(res, null, 'Password reset successfully');
}
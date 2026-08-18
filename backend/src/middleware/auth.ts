import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/generateToken';
import { prisma } from '../config/db';
import { redis } from '../config/redis';
import { AppError } from './errorHandler';

/* ── Protect — requires valid JWT ── */
export async function protect(req: Request, _res: Response, next: NextFunction) {
  // 1. Extract token
  const header = req.headers.authorization;
  let token: string | undefined;

  if (header?.startsWith('Bearer ')) {
    token = header.split(' ')[1];
  } else if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) throw new AppError('Authentication required', 401);

  // 2. Verify
  const payload = verifyAccessToken(token);
  if (!payload) throw new AppError('Invalid or expired token', 401);

  // 3. Check Redis blacklist
  try {
    const blacklisted = await redis.get('blacklist:' + token);
    if (blacklisted) throw new AppError('Token invalidated', 401);
  } catch (err) {
    // If Redis is down, skip blacklist check (graceful degradation)
    if (err instanceof AppError) throw err;
  }

  // 4. Find user
  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user || !user.isActive) throw new AppError('Account not found or deactivated', 401);

  // 5. Attach to request
  req.user = { id: user.id, role: user.role, phone: user.phone };
  next();
}

/* ── Optional Auth — doesn't throw if no token ── */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  let token: string | undefined;

  if (header?.startsWith('Bearer ')) {
    token = header.split(' ')[1];
  } else if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) return next();

  const payload = verifyAccessToken(token);
  if (!payload) return next();

  try {
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (user && user.isActive) {
      req.user = { id: user.id, role: user.role, phone: user.phone };
    }
  } catch {
    // silently continue without auth
  }

  next();
}

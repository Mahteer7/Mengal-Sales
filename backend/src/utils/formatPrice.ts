import { Prisma } from '@prisma/client';

export function formatPKR(amount: number | Prisma.Decimal): string {
  const num = typeof amount === 'number' ? amount : Number(amount);
  return `₨ ${num.toLocaleString('en-PK')}`;
}

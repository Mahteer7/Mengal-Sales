import { prisma } from '../config/db';
import { AppError } from '../middleware/errorHandler';
import { getPaginationParams, getPaginationMeta } from '../utils/paginate';

/* ── Get Product Reviews ── */
export async function getProductReviews(productId: string, query: Record<string, any>) {
  const { skip, take, page, limit } = getPaginationParams(query);

  const where = { productId, isApproved: true as const };

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
      include: { user: { select: { name: true } } },
    }),
    prisma.review.count({ where }),
  ]);

  // Compute summary
  const allReviews = await prisma.review.findMany({
    where,
    select: { rating: true },
  });

  const totalReviews = allReviews.length;
  const averageRating =
    totalReviews > 0
      ? Math.round((allReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews) * 10) / 10
      : 0;

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = allReviews.filter((r) => r.rating === star).length;
    return {
      star,
      count,
      percentage: totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0,
    };
  });

  return {
    reviews,
    meta: getPaginationMeta(total, page, limit),
    summary: { averageRating, totalReviews, ratingBreakdown },
  };
}

/* ── Create Review ── */
export async function createReview(
  data: { productId: string; rating: number; comment: string; name: string },
  userId?: string
) {
  const product = await prisma.product.findUnique({ where: { id: data.productId } });
  if (!product || !product.isActive) throw new AppError('Product not found', 404);

  if (userId) {
    const existing = await prisma.review.findFirst({
      where: { productId: data.productId, userId },
    });
    if (existing) throw new AppError('You have already reviewed this product', 409);
  }

  return prisma.review.create({
    data: {
      productId: data.productId,
      userId: userId || null,
      name: data.name,
      rating: data.rating,
      comment: data.comment,
      isVerified: !!userId,
    },
    include: { user: { select: { name: true } } },
  });
}

/* ── Delete Review (admin) ── */
export async function deleteReview(id: string) {
  const review = await prisma.review.findUnique({ where: { id } });
  if (!review) throw new AppError('Review not found', 404);
  await prisma.review.delete({ where: { id } });
}

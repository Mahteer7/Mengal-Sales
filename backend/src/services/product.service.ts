import { Prisma } from '@prisma/client';
import { prisma } from '../config/db';
import { AppError } from '../middleware/errorHandler';
import { getPaginationParams, getPaginationMeta } from '../utils/paginate';

/* ── Slug helper ── */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  let slug = slugify(base);
  let suffix = 1;
  while (true) {
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${slugify(base)}-${++suffix}`;
  }
}

/* ── Enrich product with computed fields ── */
function enrichProduct(product: any) {
  const reviewCount = product._count?.reviews ?? 0;
  const avgRating = product._avgRating ?? 0;
  return {
    ...product,
    price: Number(product.price),
    salePrice: product.salePrice ? Number(product.salePrice) : null,
    weight: product.weight ? Number(product.weight) : null,
    reviewCount,
    rating: Math.round(avgRating * 10) / 10,
    _count: undefined,
    _avgRating: undefined,
  };
}

/* ── Get Products (paginated + filtered) ── */
export async function getProducts(query: Record<string, any>) {
  const { skip, take, page, limit } = getPaginationParams(query);

  const where: Prisma.ProductWhereInput = { isActive: true };

  if (query.category) {
    where.category = { slug: query.category };
  }
  if (query.q) {
    where.OR = [
      { name: { contains: query.q, mode: 'insensitive' } },
      { description: { contains: query.q, mode: 'insensitive' } },
    ];
  }
  if (query.minPrice) where.price = { ...(where.price as any), gte: query.minPrice };
  if (query.maxPrice) where.price = { ...(where.price as any), lte: query.maxPrice };
  if (query.inStock) where.stock = { gt: 0 };
  if (query.onSale) where.salePrice = { not: null };
  if (query.isFeatured) where.isFeatured = true;
  if (query.isNew) where.isNew = true;

  // Sort
  let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: 'desc' };
  switch (query.sort) {
    case 'price-asc': orderBy = { price: 'asc' }; break;
    case 'price-desc': orderBy = { price: 'desc' }; break;
    case 'newest': orderBy = { createdAt: 'desc' }; break;
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        _count: { select: { reviews: true } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  // Get average ratings for all products in one query
  const productIds = products.map((p) => p.id);
  const ratings = await prisma.review.groupBy({
    by: ['productId'],
    where: { productId: { in: productIds }, isApproved: true },
    _avg: { rating: true },
  });
  const ratingMap = new Map(ratings.map((r) => [r.productId, r._avg.rating ?? 0]));

  const enriched = products.map((p) =>
    enrichProduct({ ...p, _avgRating: ratingMap.get(p.id) || 0 })
  );

  return { products: enriched, meta: getPaginationMeta(total, page, limit) };
}

/* ── Get Product by Slug ── */
export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      reviews: {
        where: { isApproved: true },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
      _count: { select: { reviews: true } },
    },
  });

  if (!product || !product.isActive) {
    throw new AppError('Product not found', 404);
  }

  const avgResult = await prisma.review.aggregate({
    where: { productId: product.id, isApproved: true },
    _avg: { rating: true },
  });

  return enrichProduct({ ...product, _avgRating: avgResult._avg.rating ?? 0 });
}

/* ── Get Product by ID ── */
export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  if (!product) throw new AppError('Product not found', 404);

  const avgResult = await prisma.review.aggregate({
    where: { productId: product.id, isApproved: true },
    _avg: { rating: true },
  });
  return enrichProduct({ ...product, _avgRating: avgResult._avg.rating ?? 0 });
}

/* ── Create Product ── */
export async function createProduct(data: any) {
  const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
  if (!category) throw new AppError('Category not found', 404);

  const slug = await uniqueSlug(data.name);

  const product = await prisma.product.create({
    data: { ...data, slug },
    include: {
      category: { select: { id: true, name: true, slug: true } },
    },
  });
  return enrichProduct({ ...product, _count: { reviews: 0 }, _avgRating: 0 });
}

/* ── Update Product ── */
export async function updateProduct(id: string, data: any) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) throw new AppError('Product not found', 404);

  const updateData = { ...data };
  if (data.name && data.name !== existing.name) {
    updateData.slug = await uniqueSlug(data.name, id);
  }

  const product = await prisma.product.update({
    where: { id },
    data: updateData,
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  return enrichProduct({ ...product, _avgRating: 0 });
}

/* ── Delete Product (soft) ── */
export async function deleteProduct(id: string) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) throw new AppError('Product not found', 404);
  await prisma.product.update({ where: { id }, data: { isActive: false } });
}

/* ── Featured ── */
export async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  const ids = products.map((p) => p.id);
  const ratings = await prisma.review.groupBy({
    by: ['productId'],
    where: { productId: { in: ids }, isApproved: true },
    _avg: { rating: true },
  });
  const ratingMap = new Map(ratings.map((r) => [r.productId, r._avg.rating ?? 0]));
  return products.map((p) => enrichProduct({ ...p, _avgRating: ratingMap.get(p.id) || 0 }));
}

/* ── New Arrivals ── */
export async function getNewArrivals() {
  const products = await prisma.product.findMany({
    where: { isActive: true, isNew: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  const ids = products.map((p) => p.id);
  const ratings = await prisma.review.groupBy({
    by: ['productId'],
    where: { productId: { in: ids }, isApproved: true },
    _avg: { rating: true },
  });
  const ratingMap = new Map(ratings.map((r) => [r.productId, r._avg.rating ?? 0]));
  return products.map((p) => enrichProduct({ ...p, _avgRating: ratingMap.get(p.id) || 0 }));
}

/* ── Sale Products ── */
export async function getSaleProducts() {
  const products = await prisma.product.findMany({
    where: { isActive: true, salePrice: { not: null } },
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  const ids = products.map((p) => p.id);
  const ratings = await prisma.review.groupBy({
    by: ['productId'],
    where: { productId: { in: ids }, isApproved: true },
    _avg: { rating: true },
  });
  const ratingMap = new Map(ratings.map((r) => [r.productId, r._avg.rating ?? 0]));
  return products.map((p) => enrichProduct({ ...p, _avgRating: ratingMap.get(p.id) || 0 }));
}

/* ── Related Products ── */
export async function getRelatedProducts(productId: string, categoryId: string) {
  const products = await prisma.product.findMany({
    where: { isActive: true, categoryId, id: { not: productId } },
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      _count: { select: { reviews: true } },
    },
  });
  const ids = products.map((p) => p.id);
  const ratings = await prisma.review.groupBy({
    by: ['productId'],
    where: { productId: { in: ids }, isApproved: true },
    _avg: { rating: true },
  });
  const ratingMap = new Map(ratings.map((r) => [r.productId, r._avg.rating ?? 0]));
  return products.map((p) => enrichProduct({ ...p, _avgRating: ratingMap.get(p.id) || 0 }));
}

/* ── Search (quick dropdown) ── */
export async function searchProducts(q: string) {
  if (!q || q.length < 2) return [];
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ],
    },
    take: 10,
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      salePrice: true,
      images: true,
    },
  });
  return products.map((p) => ({
    ...p,
    price: Number(p.price),
    salePrice: p.salePrice ? Number(p.salePrice) : null,
    image: p.images[0] || null,
    images: undefined,
  }));
}

/* ── Update Stock ── */
export async function updateStock(id: string, quantity: number) {
  return prisma.product.update({
    where: { id },
    data: { stock: { decrement: quantity } },
  });
}
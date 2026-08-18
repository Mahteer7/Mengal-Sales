import { prisma } from '../config/db';
import { AppError } from '../middleware/errorHandler';

/* ── Get All Categories ── */
export async function getAllCategories() {
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    include: {
      _count: {
        select: { products: { where: { isActive: true } } },
      },
    },
  });
}

/* ── Get Category by Slug ── */
export async function getCategoryBySlug(slug: string) {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      children: { where: { isActive: true } },
      _count: {
        select: { products: { where: { isActive: true } } },
      },
    },
  });
  if (!category) throw new AppError('Category not found', 404);
  return category;
}

/* ── Create Category ── */
export async function createCategory(data: {
  name: string;
  slug: string;
  image?: string;
  description?: string;
  parentId?: string;
  sortOrder?: number;
}) {
  const existing = await prisma.category.findUnique({ where: { slug: data.slug } });
  if (existing) throw new AppError('Category slug already exists', 409);
  return prisma.category.create({ data });
}

/* ── Update Category ── */
export async function updateCategory(id: string, data: any) {
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new AppError('Category not found', 404);
  return prisma.category.update({ where: { id }, data });
}

/* ── Delete Category ── */
export async function deleteCategory(id: string) {
  const existing = await prisma.category.findUnique({
    where: { id },
    include: { _count: { select: { products: true } } },
  });
  if (!existing) throw new AppError('Category not found', 404);
  if (existing._count.products > 0) {
    throw new AppError('Remove all products from this category first', 400);
  }
  await prisma.category.delete({ where: { id } });
}

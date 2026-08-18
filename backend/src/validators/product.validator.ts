import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(3).max(200),
    description: z.string().min(20),
    price: z.number().positive(),
    salePrice: z.number().positive().optional().nullable(),
    stock: z.number().int().min(0),
    categoryId: z.string().uuid(),
    images: z.array(z.string()).min(1, 'At least 1 image required').max(5, 'Max 5 images'),
    specs: z.record(z.string(), z.string()).optional(),
    tags: z.array(z.string()).optional(),
    isFeatured: z.boolean().optional(),
    isNew: z.boolean().optional(),
    badge: z.string().max(20).optional().nullable(),
    sku: z.string().optional(),
    weight: z.number().positive().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const updateProductSchema = z.object({
  body: createProductSchema.shape.body.partial(),
});

export const productQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().min(1).default(1),
    limit: z.coerce.number().min(1).max(100).default(12),
    category: z.string().optional(),
    q: z.string().optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    rating: z.coerce.number().optional(),
    inStock: z.coerce.boolean().optional(),
    onSale: z.coerce.boolean().optional(),
    isFeatured: z.coerce.boolean().optional(),
    isNew: z.coerce.boolean().optional(),
    sort: z
      .enum(['newest', 'price-asc', 'price-desc', 'rating', 'reviews'])
      .default('newest'),
  }),
});

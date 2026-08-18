import type { Product, Category } from '@/types';

export const categories: Category[] = [
  /* Men's */
  { id: '1', name: 'Perfumes', slug: 'men-perfumes', image: '/categories/perfumes-men.jpg', gender: 'men', productCount: 3 },
  { id: '2', name: 'Body Sprays', slug: 'men-body-sprays', image: '/categories/bodysprays-men.jpg', gender: 'men', productCount: 2 },
  { id: '3', name: 'Skin Care', slug: 'men-skin-care', image: '/categories/skincare-men.jpg', gender: 'men', productCount: 3 },
  /* Women's */
  { id: '4', name: 'Perfumes', slug: 'women-perfumes', image: '/categories/perfumes-women.jpg', gender: 'women', productCount: 3 },
  { id: '5', name: 'Body Sprays', slug: 'women-body-sprays', image: '/categories/bodysprays-women.jpg', gender: 'women', productCount: 2 },
  { id: '6', name: 'Makeups', slug: 'women-makeups', image: '/categories/makeups.jpg', gender: 'women', productCount: 4 },
  { id: '7', name: 'Skin Care', slug: 'women-skin-care', image: '/categories/skincare-women.jpg', gender: 'women', productCount: 3 },
];

export const products: Product[] = [
  {
    id: '1', name: 'Rose Gold Eau de Parfum 100ml', slug: 'rose-gold-edp-100ml',
    description: 'An enchanting floral fragrance with top notes of rose, jasmine, and a warm vanilla base. Long-lasting EDP formula.',
    price: 4500, salePrice: 3499, stock: 34, category: 'Perfumes', gender: 'women', images: ['/products/perfume-1.jpg'],
    isFeatured: true, badge: 'bestseller', rating: 4.9, reviewCount: 523, createdAt: '2026-04-30'
  },
  {
    id: '2', name: 'Oud Royale EDP — 50ml', slug: 'oud-royale-edp-50ml',
    description: 'Luxurious Oud-based eau de parfum with saffron, sandalwood, and amber. Bold, long-lasting oriental fragrance.',
    price: 4999, salePrice: 3999, stock: 25, category: 'Perfumes', gender: 'men', images: ['/products/perfume-2.jpg'],
    isFeatured: true, badge: 'sale', rating: 4.8, reviewCount: 234, createdAt: '2026-04-28'
  },
  {
    id: '3', name: 'Matte Liquid Lipstick Set (6 Shades)', slug: 'matte-liquid-lipstick-set',
    description: 'Long-lasting matte liquid lipsticks in 6 gorgeous shades. Transfer-proof, lightweight formula that stays all day.',
    price: 1999, salePrice: 1499, stock: 42, category: 'Makeups', gender: 'women', images: ['/products/lipstick-1.jpg'],
    isFeatured: true, badge: 'bestseller', rating: 4.6, reviewCount: 823, createdAt: '2026-04-18'
  },
  {
    id: '4', name: 'Vitamin C Brightening Serum 30ml', slug: 'vitamin-c-brightening-serum',
    description: 'Advanced Vitamin C serum with hyaluronic acid for bright, glowing skin. Reduces dark spots and fine lines.',
    price: 2499, salePrice: 1799, stock: 70, category: 'Skin Care', gender: 'women', images: ['/products/serum-1.jpg'],
    isFeatured: true, badge: 'bestseller', rating: 4.7, reviewCount: 512, createdAt: '2026-04-22'
  },
  {
    id: '5', name: 'Arctic Fresh Body Spray — 200ml', slug: 'arctic-fresh-body-spray',
    description: 'Cool and invigorating body spray with mint, eucalyptus, and ocean breeze notes. Stay fresh all day.',
    price: 699, stock: 80, category: 'Body Sprays', gender: 'men', images: ['/products/spray-1.jpg'],
    isFeatured: true, badge: 'hot', rating: 4.4, reviewCount: 356, createdAt: '2026-04-20'
  },
  {
    id: '6', name: 'Charcoal Face Wash 150ml', slug: 'charcoal-face-wash',
    description: 'Deep cleansing charcoal face wash that removes impurities, excess oil, and blackheads. For oily and combination skin.',
    price: 699, stock: 120, category: 'Skin Care', gender: 'men', images: ['/products/facewash-1.jpg'],
    isFeatured: false, rating: 4.1, reviewCount: 324, createdAt: '2026-04-05'
  },
  {
    id: '7', name: 'Eye Shadow Palette (18 Shades)', slug: 'eye-makeup-palette-18',
    description: 'Versatile eyeshadow palette with 18 shimmer and matte shades. Highly pigmented, blendable, and long-lasting.',
    price: 1799, salePrice: 1299, stock: 38, category: 'Makeups', gender: 'women', images: ['/products/palette-1.jpg'],
    isFeatured: true, badge: 'hot', rating: 4.5, reviewCount: 445, createdAt: '2026-04-02'
  },
  {
    id: '8', name: 'Beard Growth Oil — 50ml', slug: 'beard-growth-oil',
    description: 'Premium blend of argan, jojoba, and castor oil. Promotes thicker beard growth while conditioning facial hair.',
    price: 999, salePrice: 799, stock: 45, category: 'Skin Care', gender: 'men', images: ['/products/beardoil-1.jpg'],
    isFeatured: true, badge: 'hot', rating: 4.5, reviewCount: 678, createdAt: '2026-04-29'
  },
];

export const testimonials = [
  { name: 'Ayesha Khan', city: 'Karachi', rating: 5, text: 'The Rose Gold perfume is divine! Mengal Sales is my go-to for genuine fragrances. Fast delivery and beautiful packaging.', avatar: 'AK' },
  { name: 'Bilal Baloch', city: 'Quetta', rating: 5, text: 'Best men\'s grooming store in Pakistan! The Oud Royale is incredible quality. Delivery to Balochistan was fast.', avatar: 'BB' },
  { name: 'Sana Raza', city: 'Lahore', rating: 4, text: 'Ordered the lipstick set and the foundation — both amazing quality. Customer service on WhatsApp helped me pick the right shade!', avatar: 'SR' },
  { name: 'Hira Malik', city: 'Islamabad', rating: 5, text: 'COD option gave me confidence to order online. The beard oil is genuinely imported quality. Will definitely order again!', avatar: 'HM' },
];

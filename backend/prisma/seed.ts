import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

const U = (id: string, w = 600, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop`;

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.oTP.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();

  // 1. Parent Categories (Gender-based)
  const menParent = await prisma.category.create({ data: { name: 'Men', slug: 'men', description: "Men's grooming & fragrances", sortOrder: 1 } });
  const womenParent = await prisma.category.create({ data: { name: 'Women', slug: 'women', description: "Women's beauty & cosmetics", sortOrder: 2 } });

  // Sub-categories under Men
  const menPerfumes = await prisma.category.create({ data: { name: 'Perfumes', slug: 'men-perfumes', image: U('1541643600914-78b084683601'), parentId: menParent.id, sortOrder: 1 } });
  const menBodySprays = await prisma.category.create({ data: { name: 'Body Sprays', slug: 'men-body-sprays', image: U('1535585209827-a15fcdbc4c2d'), parentId: menParent.id, sortOrder: 2 } });
  const menSkinCare = await prisma.category.create({ data: { name: 'Skin Care', slug: 'men-skin-care', image: U('1556228578-0d85b1a4d571'), parentId: menParent.id, sortOrder: 3 } });

  // Sub-categories under Women
  const womenPerfumes = await prisma.category.create({ data: { name: 'Perfumes', slug: 'women-perfumes', image: U('1523293182086-7651a899d37f'), parentId: womenParent.id, sortOrder: 1 } });
  const womenBodySprays = await prisma.category.create({ data: { name: 'Body Sprays', slug: 'women-body-sprays', image: U('1556228578-0d85b1a4d571'), parentId: womenParent.id, sortOrder: 2 } });
  const womenMakeups = await prisma.category.create({ data: { name: 'Makeups', slug: 'women-makeups', image: U('1596462502278-27bfdc403348'), parentId: womenParent.id, sortOrder: 3 } });
  const womenSkinCare = await prisma.category.create({ data: { name: 'Skin Care', slug: 'women-skin-care', image: U('1570194065650-d99fb4b38b17'), parentId: womenParent.id, sortOrder: 4 } });

  console.log('✅ Created 2 parent + 7 sub-categories');

  // 2. Products (20 items across Men/Women categories)
  const products = await Promise.all([
    // Women's Perfumes (3)
    prisma.product.create({ data: { name:'Rose Gold Eau de Parfum 100ml', slug:'rose-gold-edp-100ml', description:'An enchanting floral fragrance with top notes of rose, jasmine, and a warm vanilla base.', price:4500, salePrice:3499, images:[U('1541643600914-78b084683601'),U('1523293182086-7651a899d37f')], categoryId:womenPerfumes.id, rating:4.9, reviewCount:523, stock:34, isFeatured:true, badge:'bestseller', specs:{Volume:'100 ml',Type:'EDP',Notes:'Rose / Jasmine / Vanilla'}, tags:['perfume','edp','women','floral'] }}),
    prisma.product.create({ data: { name:'Luxury Bloom Perfume Oil — 12ml', slug:'luxury-bloom-perfume-oil', description:'Concentrated alcohol-free perfume oil with peony, orchid, and white musk.', price:1499, images:[U('1588405748880-12d1d2a59f75'),U('1541643600914-78b084683601')], categoryId:womenPerfumes.id, rating:4.6, reviewCount:156, stock:40, isNew:true, badge:'new', tags:['attar','perfume-oil','women'] }}),
    prisma.product.create({ data: { name:'Velvet Rose Body Mist — 250ml', slug:'velvet-rose-body-mist', description:'Light floral body mist with rose and bergamot.', price:999, salePrice:749, images:[U('1523293182086-7651a899d37f'),U('1541643600914-78b084683601')], categoryId:womenPerfumes.id, rating:4.2, reviewCount:389, stock:110, badge:'sale', tags:['body-mist','women','rose'] }}),
    // Men's Perfumes (3)
    prisma.product.create({ data: { name:'Oud Royale EDP — 50ml', slug:'oud-royale-edp-50ml', description:'Luxurious Oud-based eau de parfum with saffron, sandalwood, and amber.', price:4999, salePrice:3999, images:[U('1541643600914-78b084683601'),U('1523293182086-7651a899d37f')], categoryId:menPerfumes.id, rating:4.8, reviewCount:234, stock:25, isFeatured:true, badge:'sale', tags:['perfume','oud','men','edp'] }}),
    prisma.product.create({ data: { name:'Noir Intense Cologne — 100ml', slug:'noir-intense-cologne', description:'Sophisticated woody fragrance with black pepper, cedarwood, and leather.', price:3500, images:[U('1513116476489-7635e79feb27'),U('1541643600914-78b084683601')], categoryId:menPerfumes.id, rating:4.7, reviewCount:312, stock:38, isNew:true, isFeatured:true, badge:'new', tags:['cologne','men','woody'] }}),
    prisma.product.create({ data: { name:'Amber Noir Perfume Oil — 12ml', slug:'amber-noir-perfume-oil', description:'Concentrated attar with amber, vanilla, and dark musk.', price:1299, salePrice:999, images:[U('1588405748880-12d1d2a59f75'),U('1523293182086-7651a899d37f')], categoryId:menPerfumes.id, rating:4.5, reviewCount:178, stock:55, badge:'sale', tags:['attar','men','amber'] }}),
    // Women's Body Sprays (2)
    prisma.product.create({ data: { name:'Fresh Bloom Body Spray — 200ml', slug:'fresh-bloom-body-spray', description:'Refreshing floral body spray with peony, lily, and green tea.', price:799, salePrice:599, images:[U('1523293182086-7651a899d37f'),U('1556228578-0d85b1a4d571')], categoryId:womenBodySprays.id, rating:4.3, reviewCount:445, stock:120, isFeatured:true, badge:'sale', tags:['body-spray','women','floral'] }}),
    prisma.product.create({ data: { name:'Vanilla Dreams Deodorant Spray — 150ml', slug:'vanilla-dreams-deo-spray', description:'Sweet and warm deodorant body spray with vanilla, coconut, and sandalwood.', price:599, images:[U('1556228578-0d85b1a4d571'),U('1570194065650-d99fb4b38b17')], categoryId:womenBodySprays.id, rating:4.1, reviewCount:267, stock:150, isNew:true, badge:'new', tags:['deo','women','vanilla'] }}),
    // Men's Body Sprays (2)
    prisma.product.create({ data: { name:'Arctic Fresh Body Spray — 200ml', slug:'arctic-fresh-body-spray', description:'Cool body spray with mint, eucalyptus, and ocean breeze notes.', price:699, images:[U('1535585209827-a15fcdbc4c2d'),U('1527799820374-dcf8d9d4a388')], categoryId:menBodySprays.id, rating:4.4, reviewCount:356, stock:80, isFeatured:true, badge:'hot', tags:['body-spray','men','cool'] }}),
    prisma.product.create({ data: { name:'Dark Knight Deodorant Spray — 150ml', slug:'dark-knight-deo-spray', description:'Bold deodorant spray with dark chocolate, oud, and musk.', price:799, salePrice:599, images:[U('1585751119414-ef2636f8aede'),U('1631729371254-42c2892f0e6e')], categoryId:menBodySprays.id, rating:4.2, reviewCount:289, stock:95, badge:'sale', tags:['deo','men','bold'] }}),
    // Women's Makeup (4)
    prisma.product.create({ data: { name:'Matte Liquid Lipstick Set — 6 Shades', slug:'matte-lipstick-set-6', description:'Long-lasting matte lipstick set. Transfer-proof 12+ hours.', price:1999, salePrice:1499, images:[U('1586495777744-4413f21062fa'),U('1596462502278-27bfdc403348')], categoryId:womenMakeups.id, rating:4.6, reviewCount:823, stock:42, isFeatured:true, badge:'bestseller', tags:['lipstick','matte','women'] }}),
    prisma.product.create({ data: { name:'Full Coverage Foundation — 12 Shades', slug:'full-coverage-foundation', description:'Buildable full coverage liquid foundation with SPF 15.', price:2499, images:[U('1631729371254-42c2892f0e6e'),U('1596462502278-27bfdc403348')], categoryId:womenMakeups.id, rating:4.4, reviewCount:312, stock:65, isFeatured:true, tags:['foundation','women','spf'] }}),
    prisma.product.create({ data: { name:'Eye Shadow Palette — Nude Essentials', slug:'eyeshadow-palette-nude', description:'18-shade nude palette with matte, shimmer, and glitter finishes.', price:1799, salePrice:1299, images:[U('1596462502278-27bfdc403348'),U('1586495777744-4413f21062fa')], categoryId:womenMakeups.id, rating:4.5, reviewCount:445, stock:38, isNew:true, isFeatured:true, badge:'hot', tags:['eyeshadow','palette','women'] }}),
    prisma.product.create({ data: { name:'Waterproof Kajal & Eyeliner Duo', slug:'waterproof-kajal-eyeliner', description:'Smudge-proof kajal with built-in felt-tip liquid liner.', price:599, images:[U('1512496015851-a90fb38ba796'),U('1522335789203-aabd1fc54bc9')], categoryId:womenMakeups.id, rating:4.0, reviewCount:567, stock:200, tags:['kajal','eyeliner','women'] }}),
    // Women's Skin Care (3)
    prisma.product.create({ data: { name:'Vitamin C Brightening Face Serum 30ml', slug:'vitamin-c-face-serum', description:'Concentrated 20% Vitamin C serum with hyaluronic acid.', price:2499, salePrice:1799, images:[U('1620916566398-39f1143ab7be'),U('1611930022073-b7a4ba5fcccd')], categoryId:womenSkinCare.id, rating:4.7, reviewCount:512, stock:70, isFeatured:true, badge:'bestseller', tags:['serum','vitamin-c','women'] }}),
    prisma.product.create({ data: { name:'Hyaluronic Acid Moisturizer 50ml', slug:'hyaluronic-moisturizer', description:'Deep hydration moisturizer with triple hyaluronic acid complex.', price:1899, salePrice:1499, images:[U('1570194065650-d99fb4b38b17'),U('1598440947619-2c35fc9aa908')], categoryId:womenSkinCare.id, rating:4.5, reviewCount:287, stock:55, isNew:true, isFeatured:true, badge:'new', tags:['moisturizer','women','hyaluronic'] }}),
    prisma.product.create({ data: { name:'Retinol Night Cream 30ml', slug:'retinol-night-cream', description:'Anti-aging retinol night cream that reduces fine lines.', price:2999, salePrice:2299, images:[U('1570194065650-d99fb4b38b17'),U('1608248543803-ba4f8c70ae0b')], categoryId:womenSkinCare.id, rating:4.6, reviewCount:198, stock:35, badge:'sale', tags:['night-cream','retinol','women'] }}),
    // Men's Skin Care (3)
    prisma.product.create({ data: { name:'Charcoal Deep Cleansing Face Wash 150ml', slug:'charcoal-face-wash', description:'Activated charcoal face wash for men. Deeply cleanses pores.', price:699, images:[U('1556228578-0d85b1a4d571'),U('1631729371254-42c2892f0e6e')], categoryId:menSkinCare.id, rating:4.1, reviewCount:324, stock:120, tags:['face-wash','men','charcoal'] }}),
    prisma.product.create({ data: { name:"Men's Anti-Aging SPF 50+ Moisturizer 60ml", slug:'mens-spf50-moisturizer', description:'Lightweight, non-greasy moisturizer with broad-spectrum UVA/UVB protection.', price:1599, salePrice:1199, images:[U('1598440947619-2c35fc9aa908'),U('1532947974-2e4c7e001a12')], categoryId:menSkinCare.id, rating:4.3, reviewCount:445, stock:90, isNew:true, isFeatured:true, badge:'new', tags:['moisturizer','men','spf'] }}),
    prisma.product.create({ data: { name:'Beard Growth Oil — 50ml', slug:'beard-growth-oil', description:'Premium blend of argan, jojoba, and castor oil for beard growth.', price:999, salePrice:799, images:[U('1608248543803-ba4f8c70ae0b'),U('1570194065650-d99fb4b38b17')], categoryId:menSkinCare.id, rating:4.5, reviewCount:678, stock:45, isNew:true, isFeatured:true, badge:'hot', tags:['beard-oil','men','grooming'] }}),
  ]);
  console.log(`✅ Created ${products.length} products`);

  // 3. Admin user
  const adminHash = await bcryptjs.hash('Admin@123456', 12);
  await prisma.user.create({
    data: { name:'Mengal Admin', phone:'+923000000000', email:'admin@mengalsales.pk', passwordHash:adminHash, role:'ADMIN', isVerified:true },
  });

  // 4. Sample customer
  const custHash = await bcryptjs.hash('Customer@123', 12);
  await prisma.user.create({
    data: { name:'Ali Hassan', phone:'+923001234567', email:'ali@example.com', passwordHash:custHash, role:'USER', isVerified:true },
  });
  console.log('✅ Created 2 users (1 admin, 1 customer)');

  // 5. Coupons
  const thirtyDays = new Date();
  thirtyDays.setDate(thirtyDays.getDate() + 30);

  await Promise.all([
    prisma.coupon.create({ data: { code:'MENGAL10', description:'10% off everything', discountType:'PERCENTAGE', discountValue:10, minOrderAmount:500 } }),
    prisma.coupon.create({ data: { code:'WELCOME20', description:'20% off for new customers', discountType:'PERCENTAGE', discountValue:20, minOrderAmount:1000, maxDiscount:500, expiresAt:thirtyDays } }),
    prisma.coupon.create({ data: { code:'FREESHIP', description:'Free shipping (₨200 off)', discountType:'FIXED', discountValue:200 } }),
  ]);
  console.log('✅ Created 3 coupons');

  // 6. Reviews for first 3 products
  const reviewData = [
    { productId:products[0].id, name:'Fatima Malik', rating:5, comment:'My skin has genuinely improved in 2 weeks. The serum feels premium!' },
    { productId:products[0].id, name:'Sana Ahmed', rating:4, comment:'Good serum but takes time to absorb. Results are visible after a month.' },
    { productId:products[0].id, name:'Hira Khan', rating:5, comment:'Best vitamin C serum I have tried in Pakistan. Worth every rupee!' },
    { productId:products[1].id, name:'Ali Hassan', rating:4, comment:'Cleans really well. My oily skin feels fresh after every wash.' },
    { productId:products[1].id, name:'Bilal Ahmed', rating:5, comment:'Great face wash for the price. No dryness at all. COD delivery was smooth.' },
    { productId:products[1].id, name:'Nadia Baloch', rating:4, comment:'Good product. Charcoal smell is strong but skin feels clean.' },
    { productId:products[2].id, name:'Zainab Bibi', rating:5, comment:'The gel-cream texture is perfect for our climate. Skin stays hydrated all day!' },
    { productId:products[2].id, name:'Ayesha Siddiqui', rating:5, comment:'Bought for my mom. She loves it! Fast delivery to Islamabad.' },
  ];
  await prisma.review.createMany({ data: reviewData.map(r => ({ ...r, isVerified: true })) });
  console.log('✅ Created 8 reviews');

  console.log('\n🎉 Seeding complete!');
}

main()
  .catch((e) => { console.error('Seed error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

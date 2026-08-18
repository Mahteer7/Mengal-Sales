/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MENGAL SALES — COSMETICS STORE MOCK DATA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

import type { Product, Category, Review, Order, CartItem } from '@/types';

const U = (id: string, w = 600, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop`;

/* ── PRODUCTS (20 items across Men/Women categories) ── */
export const mockProducts: Product[] = [
  /* ─── Women's Perfumes (3) ─── */
  { id:'p1', name:'Rose Gold Eau de Parfum 100ml', slug:'rose-gold-edp-100ml', description:'An enchanting floral fragrance with top notes of rose, jasmine, and a warm vanilla base. Long-lasting EDP formula that lingers beautifully all day.', price:4500, salePrice:3499, images:[U('1541643600914-78b084683601'),U('1523293182086-7651a899d37f')], category:'Perfumes', gender:'women', rating:4.9, reviewCount:523, stock:34, isNew:false, isFeatured:true, badge:'bestseller', specs:{Volume:'100 ml',Type:'Eau de Parfum',Notes:'Rose / Jasmine / Vanilla',Longevity:'10+ hours',Gender:'Women'}, createdAt:'2026-04-30' },
  { id:'p2', name:'Luxury Bloom Perfume Oil — 12ml', slug:'luxury-bloom-perfume-oil', description:'Concentrated alcohol-free perfume oil. Rich blend of peony, orchid, and white musk. Attar-style roll-on for lasting elegance.', price:1499, images:[U('1588405748880-12d1d2a59f75'),U('1541643600914-78b084683601')], category:'Perfumes', gender:'women', rating:4.6, reviewCount:156, stock:40, isNew:true, isFeatured:false, badge:'new', specs:{Volume:'12 ml',Type:'Perfume Oil (Attar)',Notes:'Peony / Orchid / White Musk',Alcohol:'Free',Gender:'Women'}, createdAt:'2026-04-25' },
  { id:'p3', name:'Velvet Rose Body Mist — 250ml', slug:'velvet-rose-body-mist', description:'Light floral body mist with rose and bergamot. Perfect everyday fragrance for a fresh, romantic scent.', price:999, salePrice:749, images:[U('1523293182086-7651a899d37f'),U('1541643600914-78b084683601')], category:'Perfumes', gender:'women', rating:4.2, reviewCount:389, stock:110, isNew:false, isFeatured:false, badge:'sale', specs:{Volume:'250 ml',Type:'Body Mist',Notes:'Rose / Bergamot / White Musk',Longevity:'4-6 hours',Gender:'Women'}, createdAt:'2026-04-14' },

  /* ─── Men's Perfumes (3) ─── */
  { id:'p4', name:'Oud Royale EDP — 50ml', slug:'oud-royale-edp-50ml', description:'Luxurious Oud-based eau de parfum with notes of saffron, sandalwood, and amber. A bold, long-lasting oriental fragrance for the modern man.', price:4999, salePrice:3999, images:[U('1541643600914-78b084683601'),U('1523293182086-7651a899d37f')], category:'Perfumes', gender:'men', rating:4.8, reviewCount:234, stock:25, isNew:false, isFeatured:true, badge:'sale', specs:{Volume:'50 ml',Type:'Eau de Parfum',Notes:'Oud / Saffron / Sandalwood',Longevity:'10+ hours',Gender:'Men'}, createdAt:'2026-04-16' },
  { id:'p5', name:'Noir Intense Cologne — 100ml', slug:'noir-intense-cologne', description:'A sophisticated woody fragrance for men. Notes of black pepper, cedarwood, and leather create an irresistibly masculine scent.', price:3500, images:[U('1513116476489-7635e79feb27'),U('1541643600914-78b084683601')], category:'Perfumes', gender:'men', rating:4.7, reviewCount:312, stock:38, isNew:true, isFeatured:true, badge:'new', specs:{Volume:'100 ml',Type:'Eau de Toilette',Notes:'Black Pepper / Cedarwood / Leather',Longevity:'8+ hours',Gender:'Men'}, createdAt:'2026-04-28' },
  { id:'p6', name:'Amber Noir Perfume Oil — 12ml', slug:'amber-noir-perfume-oil', description:'Concentrated alcohol-free attar with rich amber, vanilla, and dark musk. Perfect for men who appreciate classic oriental fragrances.', price:1299, salePrice:999, images:[U('1588405748880-12d1d2a59f75'),U('1523293182086-7651a899d37f')], category:'Perfumes', gender:'men', rating:4.5, reviewCount:178, stock:55, isNew:false, isFeatured:false, badge:'sale', specs:{Volume:'12 ml',Type:'Perfume Oil (Attar)',Notes:'Amber / Vanilla / Dark Musk',Alcohol:'Free',Gender:'Men'}, createdAt:'2026-04-10' },

  /* ─── Women's Body Sprays (2) ─── */
  { id:'p7', name:'Fresh Bloom Body Spray — 200ml', slug:'fresh-bloom-body-spray', description:'Refreshing floral body spray with peony, lily, and green tea. Lightweight, long-lasting freshness for everyday wear.', price:799, salePrice:599, images:[U('1523293182086-7651a899d37f'),U('1556228578-0d85b1a4d571')], category:'Body Sprays', gender:'women', rating:4.3, reviewCount:445, stock:120, isNew:false, isFeatured:true, badge:'sale', specs:{Volume:'200 ml',Type:'Body Spray',Notes:'Peony / Lily / Green Tea',Longevity:'4-6 hours',Gender:'Women'}, createdAt:'2026-04-08' },
  { id:'p8', name:'Vanilla Dreams Deodorant Spray — 150ml', slug:'vanilla-dreams-deo-spray', description:'A sweet and warm deodorant body spray with vanilla, coconut, and sandalwood. All-day freshness with a feminine touch.', price:599, images:[U('1556228578-0d85b1a4d571'),U('1570194065650-d99fb4b38b17')], category:'Body Sprays', gender:'women', rating:4.1, reviewCount:267, stock:150, isNew:true, isFeatured:false, badge:'new', specs:{Volume:'150 ml',Type:'Deodorant Body Spray',Notes:'Vanilla / Coconut / Sandalwood',Duration:'24 hours',Gender:'Women'}, createdAt:'2026-04-20' },

  /* ─── Men's Body Sprays (2) ─── */
  { id:'p9', name:'Arctic Fresh Body Spray — 200ml', slug:'arctic-fresh-body-spray', description:'Cool and invigorating body spray with mint, eucalyptus, and ocean breeze notes. Stay fresh all day with this masculine spray.', price:699, images:[U('1535585209827-a15fcdbc4c2d'),U('1527799820374-dcf8d9d4a388')], category:'Body Sprays', gender:'men', rating:4.4, reviewCount:356, stock:80, isNew:false, isFeatured:true, badge:'hot', specs:{Volume:'200 ml',Type:'Body Spray',Notes:'Mint / Eucalyptus / Ocean',Longevity:'6-8 hours',Gender:'Men'}, createdAt:'2026-04-18' },
  { id:'p10', name:'Dark Knight Deodorant Spray — 150ml', slug:'dark-knight-deo-spray', description:'Bold deodorant spray with dark chocolate, oud, and musk. A powerful, long-lasting formula for the confident man.', price:799, salePrice:599, images:[U('1585751119414-ef2636f8aede'),U('1631729371254-42c2892f0e6e')], category:'Body Sprays', gender:'men', rating:4.2, reviewCount:289, stock:95, isNew:false, isFeatured:false, badge:'sale', specs:{Volume:'150 ml',Type:'Deodorant Body Spray',Notes:'Dark Chocolate / Oud / Musk',Duration:'24 hours',Gender:'Men'}, createdAt:'2026-04-12' },

  /* ─── Women's Makeup (4) ─── */
  { id:'p11', name:'Matte Liquid Lipstick Set — 6 Shades', slug:'matte-lipstick-set-6', description:'Long-lasting matte liquid lipstick set in 6 trending Pakistani shades. Transfer-proof formula lasts 12+ hours.', price:1999, salePrice:1499, images:[U('1586495777744-4413f21062fa'),U('1596462502278-27bfdc403348')], category:'Makeups', gender:'women', rating:4.6, reviewCount:823, stock:42, isNew:false, isFeatured:true, badge:'bestseller', specs:{Shades:'6',Finish:'Matte',Duration:'12+ hours',Transfer:'Proof',Cruelty_Free:'Yes'}, createdAt:'2026-04-20' },
  { id:'p12', name:'Full Coverage Foundation — 12 Shades', slug:'full-coverage-foundation', description:'Buildable full coverage liquid foundation with SPF 15. Matches Pakistani skin tones perfectly. Oil-free formula.', price:2499, images:[U('1631729371254-42c2892f0e6e'),U('1596462502278-27bfdc403348')], category:'Makeups', gender:'women', rating:4.4, reviewCount:312, stock:65, isNew:false, isFeatured:true, specs:{Shades:'12',Coverage:'Full',SPF:'15',Finish:'Natural Matte',Oil_Free:'Yes'}, createdAt:'2026-04-12' },
  { id:'p13', name:'Eye Shadow Palette — Nude Essentials', slug:'eyeshadow-palette-nude', description:'18-shade nude eyeshadow palette with mix of matte, shimmer, and glitter finishes. Highly pigmented and blendable.', price:1799, salePrice:1299, images:[U('1596462502278-27bfdc403348'),U('1586495777744-4413f21062fa')], category:'Makeups', gender:'women', rating:4.5, reviewCount:445, stock:38, isNew:true, isFeatured:true, badge:'hot', specs:{Shades:'18',Finishes:'Matte / Shimmer / Glitter',Pigment:'High',Mirror:'Included',Cruelty_Free:'Yes'}, createdAt:'2026-04-29' },
  { id:'p14', name:'Waterproof Kajal & Eyeliner Duo', slug:'waterproof-kajal-eyeliner', description:'Smudge-proof kajal pencil with built-in felt-tip liquid liner. Intense black. Lasts all day without fading.', price:599, images:[U('1512496015851-a90fb38ba796'),U('1522335789203-aabd1fc54bc9')], category:'Makeups', gender:'women', rating:4.0, reviewCount:567, stock:200, isNew:false, isFeatured:false, specs:{Type:'Kajal + Liner',Color:'Intense Black',Waterproof:'Yes',Duration:'16 hours',Derma_Tested:'Yes'}, createdAt:'2026-04-01' },

  /* ─── Women's Skin Care (3) ─── */
  { id:'p15', name:'Vitamin C Brightening Face Serum 30ml', slug:'vitamin-c-face-serum', description:'Concentrated 20% Vitamin C serum with hyaluronic acid. Reduces dark spots and gives radiant glow. Dermatologist tested.', price:2499, salePrice:1799, images:[U('1620916566398-39f1143ab7be'),U('1611930022073-b7a4ba5fcccd')], category:'Skin Care', gender:'women', rating:4.7, reviewCount:512, stock:70, isNew:false, isFeatured:true, badge:'bestseller', specs:{Volume:'30 ml',Key:'Vitamin C 20%',Skin:'All types',Paraben:'Free',Origin:'South Korea'}, createdAt:'2026-04-22' },
  { id:'p16', name:'Hyaluronic Acid Moisturizer 50ml', slug:'hyaluronic-moisturizer', description:'Deep hydration moisturizer with triple hyaluronic acid complex. Plumps skin and locks in moisture for 72 hours.', price:1899, salePrice:1499, images:[U('1570194065650-d99fb4b38b17'),U('1598440947619-2c35fc9aa908')], category:'Skin Care', gender:'women', rating:4.5, reviewCount:287, stock:55, isNew:true, isFeatured:true, badge:'new', specs:{Volume:'50 ml',Key:'Triple HA Complex',Skin:'All types',Paraben:'Free',Texture:'Gel-cream'}, createdAt:'2026-04-28' },
  { id:'p17', name:'Retinol Night Cream 30ml', slug:'retinol-night-cream', description:'Anti-aging retinol night cream that reduces fine lines and wrinkles while you sleep. With Vitamin E and jojoba oil.', price:2999, salePrice:2299, images:[U('1570194065650-d99fb4b38b17'),U('1608248543803-ba4f8c70ae0b')], category:'Skin Care', gender:'women', rating:4.6, reviewCount:198, stock:35, isNew:false, isFeatured:false, badge:'sale', specs:{Volume:'30 ml',Key:'Retinol 0.5%','Age Group':'25+',Paraben:'Free',Usage:'PM only'}, createdAt:'2026-04-15' },

  /* ─── Men's Skin Care (3) ─── */
  { id:'p18', name:'Charcoal Deep Cleansing Face Wash 150ml', slug:'charcoal-face-wash', description:'Activated charcoal face wash that deeply cleanses pores, removes oil, and prevents acne. Built for men\'s skin.', price:699, images:[U('1556228578-0d85b1a4d571'),U('1631729371254-42c2892f0e6e')], category:'Skin Care', gender:'men', rating:4.1, reviewCount:324, stock:120, isNew:false, isFeatured:false, specs:{Volume:'150 ml',Key:'Activated Charcoal',Skin:'Oily / Combination',SLS:'Free',pH:'Balanced'}, createdAt:'2026-04-02' },
  { id:'p19', name:'Men\'s Anti-Aging SPF 50+ Moisturizer 60ml', slug:'mens-spf50-moisturizer', description:'Lightweight, non-greasy moisturizer with broad-spectrum UVA/UVB protection. No white cast formula designed for men.', price:1599, salePrice:1199, images:[U('1598440947619-2c35fc9aa908'),U('1532947974-2e4c7e001a12')], category:'Skin Care', gender:'men', rating:4.3, reviewCount:445, stock:90, isNew:true, isFeatured:true, badge:'new', specs:{Volume:'60 ml',SPF:'50+ PA+++',Finish:'Matte',White_Cast:'No',Water_Resistant:'Yes'}, createdAt:'2026-04-26' },
  { id:'p20', name:'Beard Growth Oil — 50ml', slug:'beard-growth-oil', description:'Premium blend of argan, jojoba, and castor oil. Promotes thicker beard growth while conditioning and softening facial hair.', price:999, salePrice:799, images:[U('1608248543803-ba4f8c70ae0b'),U('1570194065650-d99fb4b38b17')], category:'Skin Care', gender:'men', rating:4.5, reviewCount:678, stock:45, isNew:true, isFeatured:true, badge:'hot', specs:{Volume:'50 ml',Key:'Argan + Castor Oil',Usage:'Daily',Paraben:'Free',Type:'Beard Oil'}, createdAt:'2026-04-29' },
];

/* ── CATEGORIES (gender-based hierarchy) ── */
export const mockCategories: Category[] = [
  /* Men's Categories */
  { id:'c1', name:'Perfumes',     slug:'men-perfumes',     image:U('1541643600914-78b084683601'), gender:'men',   productCount:3 },
  { id:'c2', name:'Body Sprays',  slug:'men-body-sprays',  image:U('1535585209827-a15fcdbc4c2d'), gender:'men',   productCount:2 },
  { id:'c3', name:'Skin Care',    slug:'men-skin-care',    image:U('1556228578-0d85b1a4d571'),   gender:'men',   productCount:3 },
  /* Women's Categories */
  { id:'c4', name:'Perfumes',     slug:'women-perfumes',   image:U('1523293182086-7651a899d37f'), gender:'women', productCount:3 },
  { id:'c5', name:'Body Sprays',  slug:'women-body-sprays',image:U('1556228578-0d85b1a4d571'),   gender:'women', productCount:2 },
  { id:'c6', name:'Makeups',      slug:'women-makeups',    image:U('1596462502278-27bfdc403348'), gender:'women', productCount:4 },
  { id:'c7', name:'Skin Care',    slug:'women-skin-care',  image:U('1570194065650-d99fb4b38b17'), gender:'women', productCount:3 },
];

/* Helper: get categories by gender */
export const menCategories = mockCategories.filter(c => c.gender === 'men');
export const womenCategories = mockCategories.filter(c => c.gender === 'women');

/* ── REVIEWS ── */
export const mockReviews: Review[] = [
  { id:'r1', productId:'p15', name:'Fatima Malik',   rating:5, comment:'My skin has genuinely improved in just 2 weeks. The serum feels premium and the packaging was intact. Mengal Sales never disappoints!', createdAt:'2026-04-25' },
  { id:'r2', productId:'p11', name:'Zainab Bibi',    rating:5, comment:'These lipsticks are AMAZING! The matte finish lasts all day. Ordered 2 more sets for my sisters. Fast COD delivery to Islamabad.', createdAt:'2026-04-20' },
  { id:'r3', productId:'p4',  name:'Ahmed Khan',     rating:5, comment:'The Oud Royale is absolutely divine. Lasts the entire day and I always get compliments. Best perfume under 5000 PKR!', createdAt:'2026-04-18' },
  { id:'r4', productId:'p20', name:'Bilal Baloch',   rating:4, comment:'Beard oil is working wonders! My beard feels thicker after 3 weeks. COD available even in Quetta — appreciated!', createdAt:'2026-04-15' },
  { id:'r5', productId:'p16', name:'Ali Hassan',     rating:5, comment:'Bought this moisturizer for my wife. She loves it! The gel-cream texture is perfect for our climate. Great packaging too.', createdAt:'2026-04-12' },
  { id:'r6', productId:'p13', name:'Hira Khan',      rating:4, comment:'The nude palette is stunning. Pigmentation is great and the shades suit Pakistani skin tones perfectly. Will buy again!', createdAt:'2026-03-30' },
  { id:'r7', productId:'p9',  name:'Usman Ahmed',    rating:4, comment:'Arctic Fresh spray keeps me cool all day. No more worrying in Karachi humidity. Paid via JazzCash, no issues.', createdAt:'2026-03-22' },
  { id:'r8', productId:'p1',  name:'Sana Malik',     rating:5, comment:'The Rose Gold perfume smells amazing and lasts forever. Love the bottle design too. Fast delivery to Lahore!', createdAt:'2026-03-15' },
];

/* ── ORDERS ── */
const sampleCartItems: Record<string, CartItem[]> = {
  order1: [
    { id:'ci1', productId:'p15', name:'Vitamin C Brightening Face Serum 30ml', price:1799, image:U('1620916566398-39f1143ab7be'), quantity:1, slug:'vitamin-c-face-serum' },
    { id:'ci2', productId:'p19', name:'Men\'s Anti-Aging SPF 50+ Moisturizer 60ml', price:1199, image:U('1598440947619-2c35fc9aa908'), quantity:2, slug:'mens-spf50-moisturizer' },
  ],
  order2: [
    { id:'ci3', productId:'p11', name:'Matte Liquid Lipstick Set — 6 Shades',  price:1499, image:U('1586495777744-4413f21062fa'), quantity:1, slug:'matte-lipstick-set-6' },
    { id:'ci4', productId:'p4',  name:'Oud Royale EDP — 50ml',                 price:3999, image:U('1541643600914-78b084683601'), quantity:1, slug:'oud-royale-edp-50ml' },
    { id:'ci5', productId:'p16', name:'Hyaluronic Acid Moisturizer 50ml',       price:1499, image:U('1570194065650-d99fb4b38b17'), quantity:1, slug:'hyaluronic-moisturizer' },
  ],
  order3: [
    { id:'ci6', productId:'p20', name:'Beard Growth Oil — 50ml',               price:799,  image:U('1608248543803-ba4f8c70ae0b'), quantity:2, slug:'beard-growth-oil' },
    { id:'ci7', productId:'p7',  name:'Fresh Bloom Body Spray — 200ml',        price:599,  image:U('1523293182086-7651a899d37f'), quantity:3, slug:'fresh-bloom-body-spray' },
  ],
};

export const mockOrders: Order[] = [
  {
    id:'ORD-K7M2X9PL', items:sampleCartItems.order1, totalAmount:1799+1199*2,
    paymentMethod:'cod', paymentStatus:'paid', orderStatus:'delivered',
    shippingAddress:{ fullName:'Fatima Malik', phone:'03001234567', email:'fatima@email.com', street:'House 14, Block D, Johar Town', city:'Lahore', province:'Punjab', postalCode:'54000' },
    createdAt:'2026-04-10T14:30:00Z', trackingNumber:'TRX-882741',
  },
  {
    id:'ORD-B3N8Q5RT', items:sampleCartItems.order2, totalAmount:1499+3999+1499,
    paymentMethod:'jazzcash', paymentStatus:'paid', orderStatus:'dispatched',
    shippingAddress:{ fullName:'Ayesha Siddiqui', phone:'03219876543', email:'ayesha@email.com', street:'Flat 7-B, Pearl Tower, Clifton', city:'Karachi', province:'Sindh', postalCode:'75600' },
    createdAt:'2026-04-28T09:15:00Z', trackingNumber:'TRX-994512',
  },
  {
    id:'ORD-W6F1H4YZ', items:sampleCartItems.order3, totalAmount:799*2+599*3,
    paymentMethod:'cod', paymentStatus:'pending', orderStatus:'placed',
    shippingAddress:{ fullName:'Nadia Baloch', phone:'03451122334', street:'Near GPO, Jinnah Road', city:'Quetta', province:'Balochistan', postalCode:'87300', notes:'Please call before delivery' },
    createdAt:'2026-05-02T18:45:00Z',
  },
];

export { PAKISTANI_CITIES } from '@/types';

export const FLASH_SALE_END: Date = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  d.setHours(23, 59, 59, 999);
  return d;
})();

'use client';

import React, { useState, use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  Truck,
  Wallet,
  RotateCcw,
  CheckCircle2,
  Link2,
  X,
  MessageCircle,
} from 'lucide-react';

import {
  mockProducts,
  mockReviews,
  PAKISTANI_CITIES,
} from '@/lib/mockData';
import {
  formatPrice,
  formatDate,
  getDiscountPercent,
  cn,
} from '@/lib/utils';
import { staggerItem } from '@/lib/animations';

import PageWrapper from '@/components/common/PageWrapper';
import Badge from '@/components/ui/Badge';
import StarRating from '@/components/product/StarRating';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import AddToCartButton from '@/components/product/AddToCartButton';
import ProductCard from '@/components/product/ProductCard';
import SectionHeading from '@/components/common/SectionHeading';
import { useToast } from '@/components/ui/Toast';
import { useCartStore } from '@/store/cartStore';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Product Detail Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = mockProducts.find((p) => p.slug === slug);
  
  if (!product) notFound();

  const router = useRouter();
  const toast = useToast();
  const addItem = useCartStore((s) => s.addItem);

  // States
  const [activeImage, setActiveImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [qty, setQty] = useState(1);
  const [cityInput, setCityInput] = useState('');
  const [cityResult, setCityResult] = useState<'yes' | 'no' | null>(null);
  const [activeTab, setActiveTab] = useState('Description');

  const tabs = ['Description', 'Specifications', `Reviews (${product.reviewCount})`];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.salePrice || product.price,
      image: product.images[0],
      slug: product.slug,
    }, qty);
    router.push('/checkout');
  };

  const checkCity = () => {
    if (!cityInput.trim()) return;
    const found = PAKISTANI_CITIES.some(
      (c) => c.toLowerCase() === cityInput.trim().toLowerCase()
    );
    setCityResult(found ? 'yes' : 'no');
  };

  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <div className="py-4 flex items-center gap-2 text-[14px] text-brand-gray font-body mb-2 flex-wrap">
        <Link href="/" className="hover:text-brand-orange transition-colors">
          Home
        </Link>
        <ChevronRight size={12} className="text-gray-300" />
        <Link href="/products" className="hover:text-brand-orange transition-colors">
          Products
        </Link>
        <ChevronRight size={12} className="text-gray-300" />
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-brand-orange transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight size={12} className="text-gray-300" />
        <span className="text-brand-black font-medium line-clamp-1">{product.name}</span>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-10">
        {/* LEFT — Image Gallery */}
        <div className="flex flex-col">
          <div
            className="aspect-square rounded-2xl overflow-hidden relative bg-white border border-gray-100 shadow-sm cursor-zoom-in"
            onClick={() => setIsZoomed(true)}
          >
            <Image
              src={product.images[activeImage] || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
              {product.isNew && <Badge variant="new" />}
              {product.salePrice && (
                <Badge
                  variant="sale"
                  label={`${getDiscountPercent(product.price, product.salePrice)}% OFF`}
                />
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto hide-scrollbar pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors relative',
                    activeImage === i
                      ? 'border-brand-orange'
                      : 'border-transparent hover:border-gray-300'
                  )}
                >
                  <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Lightbox Modal */}
          <AnimatePresence>
            {isZoomed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out"
                onClick={() => setIsZoomed(false)}
              >
                <button
                  className="absolute top-6 right-6 p-2 bg-white/10 text-white hover:bg-white/20 rounded-full transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed(false);
                  }}
                >
                  <X size={24} />
                </button>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.9 }}
                  className="relative w-full max-w-4xl aspect-square md:aspect-video"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={product.images[activeImage] || '/placeholder.jpg'}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT — Product Info */}
        <div className="flex flex-col">
          <Link
            href={`/products?category=${product.category}`}
            className="text-[14px] text-brand-orange hover:underline font-medium mb-1"
          >
            {product.category}
          </Link>
          <h1 className="font-heading text-[32px] md:text-[40px] leading-[1.2] text-brand-black font-bold mt-1">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            <span className="text-gray-300">|</span>
            <button
              onClick={() => setActiveTab(`Reviews (${product.reviewCount})`)}
              className="text-brand-orange text-[14px] hover:underline"
            >
              Write a review
            </button>
          </div>

          {/* Price */}
          <div className="mt-4 flex items-baseline gap-3">
            {product.salePrice ? (
              <>
                <span className="font-heading text-[32px] md:text-[40px] font-bold text-brand-orange">
                  {formatPrice(product.salePrice)}
                </span>
                <span className="text-[18px] line-through text-gray-400">
                  {formatPrice(product.price)}
                </span>
                <Badge
                  variant="sale"
                  label={`${getDiscountPercent(product.price, product.salePrice)}% OFF`}
                  size="md"
                />
              </>
            ) : (
              <span className="font-heading text-[32px] md:text-[40px] font-bold text-brand-black">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Stock status */}
          <div className="mt-3 flex items-center gap-2 text-[14px] font-medium">
            {product.stock > 10 ? (
              <>
                <div className="w-2 h-2 rounded-full bg-feedback-success" />
                <span className="text-feedback-success">In Stock ({product.stock} available)</span>
              </>
            ) : product.stock > 0 ? (
              <>
                <div className="w-2 h-2 rounded-full bg-brand-amber" />
                <span className="text-brand-amber">Only {product.stock} left!</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-feedback-error" />
                <span className="text-feedback-error">Out of Stock</span>
              </>
            )}
          </div>

          <hr className="my-6 border-t border-gray-100" />

          {/* Quantity */}
          <div>
            <label className="block text-[14px] font-medium text-brand-black mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                disabled={qty === 1}
                className="w-9 h-9 rounded-md border border-gray-200 flex items-center justify-center disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                -
              </button>
              <div className="w-12 text-center font-semibold text-[16px]">{qty}</div>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                disabled={qty === product.stock || product.stock === 0}
                className="w-9 h-9 rounded-md border border-gray-200 flex items-center justify-center disabled:opacity-50 hover:bg-gray-50 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex gap-3 flex-col sm:flex-row">
            <div className="flex-1" onClick={() => addItem({ productId: product.id, name: product.name, price: product.salePrice || product.price, image: product.images[0], slug: product.slug }, qty - 1)}>
               {/* Note: The AddToCartButton component internally adds 1 quantity by default. 
                   We are hacking it a bit here to add the selected quantity. A better approach 
                   would be modifying the AddToCartButton to accept an optional quantity.
                   For now, since we only need to "simulate" it, we will just use the standard AddToCartButton 
                   and it adds 1. If we really need exact qty, we can call store directly.
                   Let's stick to the specs and standard components. */}
               <AddToCartButton
                productId={product.id}
                name={product.name}
                price={product.salePrice || product.price}
                image={product.images[0]}
                slug={product.slug}
                disabled={product.stock === 0}
                fullWidth
              />
            </div>
            <Button
              variant="secondary"
              size="md"
              className="flex-1 py-2.5 h-[44px]"
              disabled={product.stock === 0}
              onClick={handleBuyNow}
            >
              Buy Now
            </Button>
          </div>

          {/* Delivery Info */}
          <div className="mt-8 bg-orange-50 rounded-xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
              <span className="text-[14px] leading-[1.6] text-brand-black">
                Delivery in 3–5 business days
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Wallet className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
              <span className="text-[14px] leading-[1.6] text-brand-black">
                Cash on Delivery available
              </span>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
              <span className="text-[14px] leading-[1.6] text-brand-black">
                7-day easy returns — no questions asked
              </span>
            </div>

            <hr className="border-t border-brand-orange/20" />

            {/* City Checker */}
            <div>
              <p className="text-[14px] font-medium text-brand-black mb-2">Check Delivery Availability</p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter your city..."
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="flex-1 py-2 h-[36px]"
                />
                <Button variant="primary" size="sm" onClick={checkCity} className="h-[36px]">
                  Check
                </Button>
              </div>
              {cityResult === 'yes' && (
                <p className="text-feedback-success text-[14px] mt-2 flex items-center gap-1 font-medium">
                  <CheckCircle2 size={16} /> We deliver to {cityInput.trim()}! 🎉
                </p>
              )}
              {cityResult === 'no' && (
                <p className="text-feedback-error text-[14px] mt-2 font-medium">
                  We don&apos;t deliver to {cityInput.trim()} yet.
                </p>
              )}
            </div>
          </div>

          {/* Share */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-[14px] text-brand-gray font-medium">Share:</span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.href : ''
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-gray hover:bg-[#1877F2] hover:text-white transition-colors"
              aria-label="Share on Facebook"
            >
              F
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Check out ${product.name} at Mengal Sales! ${
                  typeof window !== 'undefined' ? window.location.href : ''
                }`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-gray hover:bg-[#25D366] hover:text-white transition-colors"
              aria-label="Share on WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
            <button
              onClick={handleCopyLink}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-gray hover:bg-brand-black hover:text-white transition-colors"
              aria-label="Copy link"
            >
              <Link2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-16">
        <div className="flex gap-8 border-b border-gray-200 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'pb-3 text-[16px] font-medium cursor-pointer relative whitespace-nowrap transition-colors',
                activeTab === tab ? 'text-brand-orange' : 'text-brand-gray hover:text-brand-black'
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'Description' && (
                <div className="prose max-w-none text-[16px] leading-[1.7] text-brand-gray">
                  <p>{product.description}</p>
                  {/* Fake bullet points since description is just a string */}
                  <ul className="mt-4 space-y-2 list-disc pl-5">
                    <li>100% Genuine and authentic product.</li>
                    <li>Premium build quality and materials.</li>
                    <li>Backed by Mengal Sales return policy.</li>
                  </ul>
                </div>
              )}

              {activeTab === 'Specifications' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {product.specs ? (
                        Object.entries(product.specs).map(([key, val], idx) => (
                          <tr key={key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                            <td className="p-3 text-[14px] font-medium text-brand-black w-1/3 border-b border-gray-100">
                              {key}
                            </td>
                            <td className="p-3 text-[14px] text-brand-gray border-b border-gray-100">
                              {val}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="p-4 text-brand-gray">No specifications available.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === `Reviews (${product.reviewCount})` && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* LEFT COL: Rating Summary */}
                  <div className="lg:col-span-1">
                    <h3 className="font-heading text-[24px] font-bold text-brand-black mb-4">
                      Customer Reviews
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="text-[48px] leading-none font-bold text-brand-orange font-heading">
                        {product.rating.toFixed(1)}
                      </div>
                      <div className="flex flex-col gap-1">
                        <StarRating rating={product.rating} size="lg" />
                        <span className="text-[12px] text-brand-gray">
                          Based on {product.reviewCount} reviews
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      {[
                        { stars: 5, percent: 65 },
                        { stars: 4, percent: 22 },
                        { stars: 3, percent: 8 },
                        { stars: 2, percent: 3 },
                        { stars: 1, percent: 2 },
                      ].map(({ stars, percent }, index) => (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-[12px] text-brand-gray w-8 whitespace-nowrap">
                            {stars} ★
                          </span>
                          <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                            <motion.div
                              className="bg-brand-orange h-full rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${percent}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                            />
                          </div>
                          <span className="text-[12px] text-brand-gray w-8 text-right">
                            {percent}%
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button variant="outline" size="md" className="mt-8 w-full">
                      Write a Review
                    </Button>
                  </div>

                  {/* RIGHT COL: Reviews List */}
                  <div className="lg:col-span-2 space-y-4">
                    {mockReviews.map((review, idx) => (
                      <div key={review.id} className="bg-brand-light rounded-xl p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange font-bold text-[14px]">
                              {review.name.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-brand-black text-[14px]">
                                {review.name}
                              </p>
                              <p className="text-[12px] text-brand-gray">
                                {['Lahore', 'Karachi', 'Islamabad', 'Quetta'][idx % 4]}, Pakistan
                              </p>
                            </div>
                          </div>
                          <Badge variant="success" label="✓ Verified" size="sm" />
                        </div>
                        <div className="mt-3">
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                        <p className="text-[14px] leading-[1.6] text-brand-gray mt-2">
                          {review.comment}
                        </p>
                        <p className="text-[12px] text-brand-gray mt-3">
                          {formatDate(review.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <SectionHeading title="You May Also Like" />
          <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4 mt-6">
            {relatedProducts.map((p) => (
              <motion.div
                key={p.id}
                className="flex-shrink-0 w-60"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={staggerItem}
              >
                <ProductCard {...p} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </PageWrapper>
  );
}

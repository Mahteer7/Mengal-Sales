'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import StarRating from './StarRating';
import PriceBadge from './PriceBadge';
import WishlistButton from './WishlistButton';
import AddToCartButton from './AddToCartButton';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  badge?: string;
  category: string;
}

export default function ProductCard({
  id, name, slug, price, salePrice, images,
  rating, reviewCount, stock, isNew, badge, category,
}: ProductCardProps) {
  return (
    <div className="group relative">
      <Link href={`/products/${slug}`} className="block">
        <div
          className="bg-brand-surface rounded-card overflow-hidden shadow-card hover:shadow-card-hover transition-all"
          style={{
            transitionDuration: 'var(--dur-base)',
            transitionTimingFunction: 'var(--ease-out)',
          }}
        >
          {/* ── Image Area ── */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={images[0] || '/placeholder.jpg'}
              alt={name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Top-left badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
              {isNew && <Badge variant="new" size="sm" />}
              {salePrice && <Badge variant="sale" size="sm" />}
              {badge && badge !== 'sale' && badge !== 'new' && (
                <Badge
                  variant="custom"
                  label={badge}
                  size="sm"
                  className="bg-brand-amber text-white"
                />
              )}
            </div>

            {/* Top-right wishlist */}
            <div className="absolute top-2 right-2 z-10">
              <WishlistButton productId={id} />
            </div>

            {/* Bottom: Add to Cart slides up on hover */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-10"
            >
              <AddToCartButton
                productId={id}
                name={name}
                price={salePrice || price}
                image={images[0] || '/placeholder.jpg'}
                slug={slug}
                disabled={stock <= 0}
              />
            </motion.div>
          </div>

          {/* ── Content Area ── */}
          <div className="p-3.5">
            {/* Category */}
            <p className="text-[12px] leading-[1.5] text-brand-gray uppercase tracking-wider mb-1 font-body">
              {category}
            </p>

            {/* Name */}
            <h3 className="text-[14px] leading-[1.6] font-semibold text-brand-black line-clamp-2 group-hover:text-brand-orange transition-colors font-body mb-1.5">
              {name}
            </h3>

            {/* Stars */}
            <StarRating rating={rating} reviewCount={reviewCount} size="sm" />

            {/* Price */}
            <div className="mt-2">
              <PriceBadge price={price} salePrice={salePrice} size="sm" />
            </div>

            {/* COD badge */}
            {stock > 0 && (
              <div className="mt-2">
                <Badge variant="cod" size="sm" />
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

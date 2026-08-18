'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim().length >= 2
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const showDropdown = focused && query.trim().length >= 2;

  // Click outside to close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && results[selectedIndex]) {
        window.location.href = `/products/${results[selectedIndex].slug}`;
      } else if (query.trim()) {
        window.location.href = `/search?q=${encodeURIComponent(query)}`;
      }
    } else if (e.key === 'Escape') {
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSelectedIndex(-1); }}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-2.5 rounded-full border border-brand-gray/20 text-[14px] font-body bg-white text-brand-black placeholder:text-brand-gray/60 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
          style={{ transitionDuration: 'var(--dur-fast)' }}
          aria-label="Search products"
        />
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-card-hover border border-brand-gray/10 overflow-hidden z-50"
          >
            {results.length > 0 ? (
              <>
                {results.map((product, i) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setFocused(false)}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                      i === selectedIndex ? 'bg-gray-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-md shrink-0 overflow-hidden">
                      <div className="w-full h-full bg-brand-gray/10" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-brand-black truncate">{product.name}</p>
                      <p className="text-[13px] text-brand-orange font-semibold">
                        {formatPrice(product.salePrice || product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
                <Link
                  href={`/search?q=${encodeURIComponent(query)}`}
                  onClick={() => setFocused(false)}
                  className="block px-4 py-2.5 text-[13px] font-semibold text-brand-orange border-t border-brand-gray/10 hover:bg-brand-orange/5 transition-colors"
                >
                  See all results for &quot;{query}&quot; →
                </Link>
              </>
            ) : (
              <div className="px-4 py-6 text-center text-[14px] text-brand-gray">
                No products found for &quot;{query}&quot;
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

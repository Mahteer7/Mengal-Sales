'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronDown,
  SearchX,
  LayoutGrid,
  List as ListIcon,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { mockProducts, mockCategories } from '@/lib/mockData';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { formatPrice } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';
import StarRating from '@/components/product/StarRating';
import PageWrapper from '@/components/common/PageWrapper';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Products Page Content
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const uniqueCategories = ['Perfumes', 'Body Sprays', 'Makeups', 'Skin Care'];

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlGender = searchParams.get('gender') || 'All';
  const urlCategory = searchParams.get('category') || 'All';
  const urlQ = searchParams.get('q') || '';
  const urlSort = searchParams.get('sort') || 'newest';
  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  
  // Local state for filters
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  
  // UI state
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Collapsible states
  const [genderOpen, setGenderOpen] = useState(true);
  const [catOpen, setCatOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);
  const [availOpen, setAvailOpen] = useState(true);

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [urlGender, urlCategory, urlQ, urlSort, urlPage, minPrice, maxPrice, ratingFilter, inStockOnly, onSaleOnly]);

  // Handle URL updates
  const updateUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      if (val === null) params.delete(key);
      else params.set(key, val);
    });
    // Reset to page 1 on filter change
    if (!updates.page) params.set('page', '1');
    router.push(`/products?${params.toString()}`);
  };

  const clearFilters = () => {
    setMinPrice(0);
    setMaxPrice(10000);
    setRatingFilter(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
    updateUrl({ gender: null, category: null, q: null, sort: null, page: null });
  };

  const isFilterActive = urlGender !== 'All' || urlCategory !== 'All' || urlQ !== '' || minPrice > 0 || maxPrice < 10000 || ratingFilter > 0 || inStockOnly || onSaleOnly;

  // Get the display name for the selected category
  const getActiveCategoryName = () => {
    if (urlCategory === 'All') return null;
    const cat = mockCategories.find(c => c.slug === urlCategory);
    return cat ? `${cat.gender === 'men' ? "Men's" : "Women's"} ${cat.name}` : urlCategory;
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];

    // Gender filter
    if (urlGender !== 'All') {
      result = result.filter(p => p.gender === urlGender);
    }

    // Category filter
    if (urlCategory !== 'All') {
      const cat = mockCategories.find(c => c.slug === urlCategory);
      if (cat) {
        result = result.filter(p => p.category === cat.name && p.gender === cat.gender);
      }
    }

    // Search
    if (urlQ) {
      const q = urlQ.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Price
    result = result.filter(p => {
      const pPrice = p.salePrice || p.price;
      return pPrice >= minPrice && pPrice <= maxPrice;
    });

    // Rating
    if (ratingFilter > 0) {
      result = result.filter(p => p.rating >= ratingFilter);
    }

    // Availability
    if (inStockOnly) result = result.filter(p => p.stock > 0);
    if (onSaleOnly) result = result.filter(p => !!p.salePrice);

    // Sort
    switch (urlSort) {
      case 'price-asc':
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [urlGender, urlCategory, urlQ, urlSort, minPrice, maxPrice, ratingFilter, inStockOnly, onSaleOnly]);

  // Pagination
  const ITEMS_PER_PAGE = 12;
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice((urlPage - 1) * ITEMS_PER_PAGE, urlPage * ITEMS_PER_PAGE);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Gender Filter */}
      <div>
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setGenderOpen(!genderOpen)}>
          <h3 className="font-heading font-semibold text-brand-black">Gender</h3>
          <motion.div animate={{ rotate: genderOpen ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
        </div>
        <AnimatePresence>
          {genderOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-3 space-y-1.5">
                {['All', 'men', 'women'].map(g => {
                  const isSelected = urlGender === g;
                  const label = g === 'All' ? 'All' : g === 'men' ? "Men's" : "Women's";
                  const count = g === 'All' ? mockProducts.length : mockProducts.filter(p => p.gender === g).length;
                  
                  return (
                    <label key={g} className="flex items-center gap-2 py-1 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="gender" 
                        checked={isSelected}
                        onChange={() => updateUrl({ gender: g === 'All' ? null : g, category: null })}
                        className="hidden" 
                      />
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-brand-orange' : 'border-gray-300 group-hover:border-brand-orange'}`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-brand-orange" />}
                      </div>
                      <span className="text-[14px] text-brand-black">{label}</span>
                      <span className="text-[12px] text-gray-400 ml-auto">({count})</span>
                    </label>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Category Filter */}
      <div className="border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setCatOpen(!catOpen)}>
          <h3 className="font-heading font-semibold text-brand-black">Category</h3>
          <motion.div animate={{ rotate: catOpen ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
        </div>
        <AnimatePresence>
          {catOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-3 space-y-1.5">
                {/* All option */}
                <label className="flex items-center gap-2 py-1 cursor-pointer group">
                  <input type="radio" name="category" checked={urlCategory === 'All'} onChange={() => updateUrl({ category: null })} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${urlCategory === 'All' ? 'border-brand-orange' : 'border-gray-300 group-hover:border-brand-orange'}`}>
                    {urlCategory === 'All' && <div className="w-2 h-2 rounded-full bg-brand-orange" />}
                  </div>
                  <span className="text-[14px] text-brand-black">All Categories</span>
                </label>

                {/* Filtered categories based on gender selection */}
                {mockCategories
                  .filter(c => urlGender === 'All' || c.gender === urlGender)
                  .map(cat => {
                    const isSelected = urlCategory === cat.slug;
                    return (
                      <label key={cat.id} className="flex items-center gap-2 py-1 cursor-pointer group">
                        <input type="radio" name="category" checked={isSelected} onChange={() => updateUrl({ category: cat.slug, gender: cat.gender || null })} className="hidden" />
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-brand-orange' : 'border-gray-300 group-hover:border-brand-orange'}`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-brand-orange" />}
                        </div>
                        <span className="text-[14px] text-brand-black">
                          {cat.gender === 'men' ? '♂ ' : '♀ '}{cat.name}
                        </span>
                        {cat.productCount !== undefined && <span className="text-[12px] text-gray-400 ml-auto">({cat.productCount})</span>}
                      </label>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Price Filter */}
      <div className="border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setPriceOpen(!priceOpen)}>
          <h3 className="font-heading font-semibold text-brand-black">Price Range</h3>
          <motion.div animate={{ rotate: priceOpen ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
        </div>
        <AnimatePresence>
          {priceOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between text-[14px] font-medium text-brand-black">
                  <span>{formatPrice(minPrice)}</span>
                  <span>{formatPrice(maxPrice)}</span>
                </div>
                <div className="space-y-3">
                  <input type="range" min="0" max="10000" step="100" value={minPrice} onChange={e => setMinPrice(Number(e.target.value))} className="w-full accent-brand-orange" />
                  <input type="range" min="0" max="10000" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-brand-orange" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rating Filter */}
      <div className="border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setRatingOpen(!ratingOpen)}>
          <h3 className="font-heading font-semibold text-brand-black">Rating</h3>
          <motion.div animate={{ rotate: ratingOpen ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
        </div>
        <AnimatePresence>
          {ratingOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-3 space-y-1">
                {[
                  { val: 4.5, label: '4.5 & up' },
                  { val: 4.0, label: '4.0 & up' },
                  { val: 3.0, label: '3.0 & up' },
                  { val: 0, label: 'Any rating' },
                ].map(r => (
                  <div 
                    key={r.val} 
                    onClick={() => setRatingFilter(r.val)}
                    className={`flex items-center gap-2 py-1.5 px-2 rounded-lg cursor-pointer transition-colors ${ratingFilter === r.val ? 'bg-orange-50' : 'hover:bg-gray-50'}`}
                  >
                    {r.val > 0 ? (
                      <>
                        <StarRating rating={r.val} size="sm" />
                        <span className="text-[12px] text-brand-gray">& up</span>
                      </>
                    ) : (
                      <span className="text-[14px] text-brand-black">Any rating</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Availability Filter */}
      <div className="border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setAvailOpen(!availOpen)}>
          <h3 className="font-heading font-semibold text-brand-black">Availability</h3>
          <motion.div animate={{ rotate: availOpen ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
        </div>
        <AnimatePresence>
          {availOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-3 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} className="rounded text-brand-orange focus:ring-brand-orange" />
                  <span className="text-[14px] text-brand-black">In Stock only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={onSaleOnly} onChange={e => setOnSaleOnly(e.target.checked)} className="rounded text-brand-orange focus:ring-brand-orange" />
                  <span className="text-[14px] text-brand-black">On Sale</span>
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <div className="py-4 flex items-center gap-2 text-[14px] text-brand-gray font-body mb-4">
        <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
        <ChevronRight size={12} className="text-gray-300" />
        <span className={!getActiveCategoryName() && urlGender === 'All' ? 'text-brand-black font-medium' : ''}>Products</span>
        {urlGender !== 'All' && (
          <>
            <ChevronRight size={12} className="text-gray-300" />
            <span className={!getActiveCategoryName() ? 'text-brand-orange font-medium' : 'text-brand-gray'}>
              {urlGender === 'men' ? "Men's" : "Women's"}
            </span>
          </>
        )}
        {getActiveCategoryName() && (
          <>
            <ChevronRight size={12} className="text-gray-300" />
            <span className="text-brand-orange font-medium">
              {getActiveCategoryName()}
            </span>
          </>
        )}
      </div>

      {/* Mobile Filter Sticky Bar */}
      <div className="md:hidden sticky top-[60px] z-40 bg-white border-b border-gray-100 py-3 mb-6 flex gap-3">
        <Button variant="outline" size="sm" icon={<SlidersHorizontal size={16} />} onClick={() => setMobileFilterOpen(true)} className="flex-1">
          Filters {isFilterActive && <div className="w-2 h-2 rounded-full bg-brand-orange" />}
        </Button>
        <select 
          value={urlSort} 
          onChange={e => updateUrl({ sort: e.target.value })}
          className="flex-1 border border-brand-orange text-brand-orange rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Best Rating</option>
          <option value="reviews">Most Reviewed</option>
        </select>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto z-50 md:hidden flex flex-col shadow-card-hover"
            >
              <div className="p-4 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="font-heading font-semibold text-lg">Filters</h2>
                <button onClick={() => setMobileFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
              </div>
              <div className="p-6 flex-1 overflow-y-auto">
                <FilterContent />
              </div>
              <div className="p-4 border-t border-gray-100 sticky bottom-0 bg-white flex items-center justify-between">
                {isFilterActive && <button onClick={clearFilters} className="text-[14px] text-brand-gray underline">Clear All</button>}
                <Button variant="primary" onClick={() => setMobileFilterOpen(false)} className="ml-auto">Apply Filters</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-bold text-lg">Filters</h2>
              {isFilterActive && (
                <button onClick={clearFilters} className="text-brand-orange text-[14px] font-medium hover:underline">
                  Clear All
                </button>
              )}
            </div>
            <FilterContent />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <p className="text-[14px] text-brand-gray">Showing {filteredProducts.length} products</p>
              {/* Active Chips */}
              {isFilterActive && (
                <div className="flex gap-2 flex-wrap mt-2">
                  {urlGender !== 'All' && (
                    <span className="bg-orange-100 text-brand-orange rounded-full px-3 py-1 text-[12px] font-medium flex items-center gap-1">
                      {urlGender === 'men' ? "Men's" : "Women's"}
                      <X size={12} className="cursor-pointer" onClick={() => updateUrl({ gender: null, category: null })} />
                    </span>
                  )}
                  {urlCategory !== 'All' && (
                    <span className="bg-orange-100 text-brand-orange rounded-full px-3 py-1 text-[12px] font-medium flex items-center gap-1">
                      {getActiveCategoryName()}
                      <X size={12} className="cursor-pointer" onClick={() => updateUrl({ category: null })} />
                    </span>
                  )}
                  {inStockOnly && (
                    <span className="bg-orange-100 text-brand-orange rounded-full px-3 py-1 text-[12px] font-medium flex items-center gap-1">
                      In Stock <X size={12} className="cursor-pointer" onClick={() => setInStockOnly(false)} />
                    </span>
                  )}
                  {onSaleOnly && (
                    <span className="bg-orange-100 text-brand-orange rounded-full px-3 py-1 text-[12px] font-medium flex items-center gap-1">
                      On Sale <X size={12} className="cursor-pointer" onClick={() => setOnSaleOnly(false)} />
                    </span>
                  )}
                  {ratingFilter > 0 && (
                    <span className="bg-orange-100 text-brand-orange rounded-full px-3 py-1 text-[12px] font-medium flex items-center gap-1">
                      {ratingFilter}+ Stars <X size={12} className="cursor-pointer" onClick={() => setRatingFilter(0)} />
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <select 
                value={urlSort} 
                onChange={e => updateUrl({ sort: e.target.value })}
                className="border border-gray-200 rounded-md px-3 py-2 text-[14px] focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none cursor-pointer bg-white"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Best Rating</option>
                <option value="reviews">Most Reviewed</option>
              </select>
              <div className="flex bg-gray-100 rounded-md p-1">
                <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow text-brand-orange' : 'text-gray-500 hover:text-brand-black'}`}>
                  <LayoutGrid size={18} />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow text-brand-orange' : 'text-gray-500 hover:text-brand-black'}`}>
                  <ListIcon size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Products */}
          {loading ? (
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5' : 'grid-cols-1 gap-4'}`}>
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-card h-80 animate-pulse skeleton" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
              <SearchX size={64} className="mx-auto text-gray-300" />
              <h3 className="text-[24px] font-heading font-bold text-brand-black mt-4">No products found</h3>
              <p className="text-brand-gray mt-2">Try adjusting your filters or search query.</p>
              <Button variant="primary" onClick={clearFilters} className="mt-6">Clear Filters</Button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${urlGender}-${urlCategory}-${urlSort}-${viewMode}-${urlPage}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'
                    : 'flex flex-col gap-4'
                }
              >
                {currentProducts.map(p => (
                  <motion.div key={p.id} variants={staggerItem} className={viewMode === 'list' ? 'w-full' : ''}>
                    {viewMode === 'grid' ? (
                      <ProductCard {...p} />
                    ) : (
                      <div className="flex gap-4 bg-white rounded-xl shadow-card p-4 hover:shadow-card-hover transition-shadow items-center">
                        <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <Image src={p.images[0]} alt={p.name} width={128} height={128} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[12px] text-brand-gray uppercase tracking-wider">
                            {p.gender === 'men' ? '♂' : '♀'} {p.category}
                          </p>
                          <Link href={`/products/${p.slug}`} className="text-[16px] font-semibold text-brand-black hover:text-brand-orange line-clamp-2 mt-1">
                            {p.name}
                          </Link>
                          <div className="mt-2"><StarRating rating={p.rating} reviewCount={p.reviewCount} size="sm" /></div>
                          <div className="mt-2 flex items-center gap-3">
                            <span className="font-heading font-bold text-brand-orange text-lg">{formatPrice(p.salePrice || p.price)}</span>
                            {p.salePrice && <span className="text-gray-400 line-through text-sm">{formatPrice(p.price)}</span>}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button 
                onClick={() => updateUrl({ page: String(urlPage - 1) })}
                disabled={urlPage === 1}
                className="px-3 py-1.5 text-sm font-medium text-brand-gray hover:text-brand-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Prev
              </button>
              
              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                if (totalPages > 5) {
                  if (pageNum !== 1 && pageNum !== totalPages && Math.abs(urlPage - pageNum) > 1) {
                    if (pageNum === 2 || pageNum === totalPages - 1) return <span key={pageNum} className="text-gray-400">...</span>;
                    return null;
                  }
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => updateUrl({ page: String(pageNum) })}
                    className={`w-9 h-9 rounded-md flex items-center justify-center text-sm font-medium transition-colors ${
                      urlPage === pageNum ? 'bg-brand-orange text-white' : 'text-brand-gray hover:bg-orange-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button 
                onClick={() => updateUrl({ page: String(urlPage + 1) })}
                disabled={urlPage === totalPages}
                className="px-3 py-1.5 text-sm font-medium text-brand-gray hover:text-brand-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProductsContent />
    </Suspense>
  );
}

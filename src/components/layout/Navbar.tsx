'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHydrated } from '@/hooks/useHydrated';
import AnnouncementBar from '@/components/common/AnnouncementBar';
import SearchBar from './SearchBar';
import CartDrawer from './CartDrawer';

const menLinks = [
  { label: 'Perfumes', href: '/products?gender=men&category=men-perfumes' },
  { label: 'Body Sprays', href: '/products?gender=men&category=men-body-sprays' },
  { label: 'Skin Care', href: '/products?gender=men&category=men-skin-care' },
];

const womenLinks = [
  { label: 'Perfumes', href: '/products?gender=women&category=women-perfumes' },
  { label: 'Body Sprays', href: '/products?gender=women&category=women-body-sprays' },
  { label: 'Makeups', href: '/products?gender=women&category=women-makeups' },
  { label: 'Skin Care', href: '/products?gender=women&category=women-skin-care' },
];

export default function Navbar() {
  const hydrated = useHydrated();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<'men' | 'women' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'men' | 'women' | null>(null);

  const cartItems = useCartStore((s) => s.totalItems);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishlistCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMobileOpen(false); setMegaMenu(null); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const cartCount = hydrated ? cartItems() : 0;
  const wishCount = hydrated ? wishlistCount : 0;

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Announcement Bar */}
        <AnnouncementBar />

        {/* Main Navbar */}
        <nav
          className={`
            bg-white transition-all
            ${scrolled ? 'shadow-card backdrop-blur-sm py-2' : 'py-3 md:py-4'}
          `}
          style={{ transitionDuration: 'var(--dur-base)', transitionTimingFunction: 'var(--ease-out)' }}
        >
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="text-brand-orange font-heading font-extrabold text-xl md:text-2xl tracking-tight">
                MENGAL
              </span>
              <span className="text-brand-black font-heading font-bold text-xl md:text-2xl tracking-tight">
                SALES
              </span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-[500px]">
              <SearchBar />
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-1 md:gap-3">
              {/* Mobile search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 text-brand-black hover:text-brand-orange transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2 text-brand-black hover:text-brand-orange transition-colors hidden md:flex"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center leading-none">
                    {wishCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => openDrawer()}
                className="relative p-2 text-brand-black hover:text-brand-orange transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none px-1"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* User (desktop) */}
              <Link
                href="/account"
                className="hidden md:flex p-2 text-brand-black hover:text-brand-orange transition-colors"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Hamburger (mobile) */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-brand-black"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile search (slide-down) */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden px-4 pb-3"
              >
                <SearchBar />
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Desktop category strip — mega-menu triggers */}
        <div
          className="hidden md:block bg-white border-t border-brand-gray/10 relative"
          onMouseLeave={() => setMegaMenu(null)}
        >
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center gap-1 py-2">
            <Link
              href="/products"
              className="px-3 py-1.5 text-[13px] font-medium text-brand-gray hover:text-brand-orange whitespace-nowrap transition-colors relative group"
            >
              All Products
              <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>

            {/* Men trigger */}
            <button
              onMouseEnter={() => setMegaMenu('men')}
              className={`flex items-center gap-1 px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors relative group ${megaMenu === 'men' ? 'text-brand-orange' : 'text-brand-gray hover:text-brand-orange'}`}
            >
              Men
              <ChevronDown size={12} className={`transition-transform ${megaMenu === 'men' ? 'rotate-180' : ''}`} />
              {megaMenu === 'men' && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-orange" />}
            </button>

            {/* Women trigger */}
            <button
              onMouseEnter={() => setMegaMenu('women')}
              className={`flex items-center gap-1 px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors relative group ${megaMenu === 'women' ? 'text-brand-orange' : 'text-brand-gray hover:text-brand-orange'}`}
            >
              Women
              <ChevronDown size={12} className={`transition-transform ${megaMenu === 'women' ? 'rotate-180' : ''}`} />
              {megaMenu === 'women' && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-orange" />}
            </button>
          </div>

          {/* Mega-menu dropdown */}
          <AnimatePresence>
            {megaMenu && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-brand-gray/10 shadow-lg z-50"
                onMouseEnter={() => setMegaMenu(megaMenu)}
                onMouseLeave={() => setMegaMenu(null)}
              >
                <div className="max-w-[1400px] mx-auto px-8 py-6">
                  <div className="flex gap-12">
                    {/* Links */}
                    <div className="flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-brand-orange mb-4">
                        {megaMenu === 'men' ? "Men's Collection" : "Women's Collection"}
                      </p>
                      <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                        {(megaMenu === 'men' ? menLinks : womenLinks).map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMegaMenu(null)}
                            className="py-2 px-3 text-[14px] font-medium text-brand-black hover:text-brand-orange hover:bg-orange-50/60 rounded-lg transition-all group flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/40 group-hover:bg-brand-orange transition-colors" />
                            {link.label}
                          </Link>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <Link
                          href={`/products?gender=${megaMenu}`}
                          onClick={() => setMegaMenu(null)}
                          className="text-[13px] font-semibold text-brand-orange hover:underline inline-flex items-center gap-1"
                        >
                          Shop All {megaMenu === 'men' ? "Men's" : "Women's"} →
                        </Link>
                      </div>
                    </div>

                    {/* Decorative gradient panel */}
                    <div className="w-64 rounded-xl overflow-hidden relative hidden lg:block">
                      <div className={`absolute inset-0 ${megaMenu === 'men'
                        ? 'bg-gradient-to-br from-slate-800 to-slate-950'
                        : 'bg-gradient-to-br from-rose-400 to-pink-600'
                      }`} />
                      <div className="relative p-6 flex flex-col justify-end h-full min-h-[160px]">
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-widest">
                          {megaMenu === 'men' ? 'FOR HIM' : 'FOR HER'}
                        </p>
                        <p className="text-white font-heading font-bold text-lg mt-1">
                          {megaMenu === 'men' ? 'Bold & Refined' : 'Elegant & Radiant'}
                        </p>
                        <p className="text-white/60 text-[12px] mt-1">
                          Explore our curated collection
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile menu (slide-down) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-white border-t border-brand-gray/10 shadow-card"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-[15px] font-medium text-brand-black hover:text-brand-orange hover:bg-brand-orange/5 rounded-md transition-colors"
                >
                  All Products
                </Link>

                {/* Men Accordion */}
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === 'men' ? null : 'men')}
                  className="flex items-center justify-between px-3 py-2.5 text-[15px] font-medium text-brand-black hover:text-brand-orange rounded-md transition-colors"
                >
                  Men
                  <ChevronDown size={16} className={`transition-transform ${mobileAccordion === 'men' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'men' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-6 pb-2 flex flex-col gap-0.5">
                        {menLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="px-3 py-2 text-[14px] text-brand-gray hover:text-brand-orange rounded-md transition-colors"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Women Accordion */}
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === 'women' ? null : 'women')}
                  className="flex items-center justify-between px-3 py-2.5 text-[15px] font-medium text-brand-black hover:text-brand-orange rounded-md transition-colors"
                >
                  Women
                  <ChevronDown size={16} className={`transition-transform ${mobileAccordion === 'women' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'women' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-6 pb-2 flex flex-col gap-0.5">
                        {womenLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="px-3 py-2 text-[14px] text-brand-gray hover:text-brand-orange rounded-md transition-colors"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="border-t border-brand-gray/10 mt-2 pt-2">
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 text-[15px] font-medium text-brand-black hover:text-brand-orange"
                  >
                    <User className="w-4 h-4" /> My Account
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 text-[15px] font-medium text-brand-black hover:text-brand-orange"
                  >
                    <Heart className="w-4 h-4" /> Wishlist {wishCount > 0 && `(${wishCount})`}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Drawer (rendered here for portal-like behavior) */}
      <CartDrawer />
    </>
  );
}

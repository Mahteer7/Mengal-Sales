'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Lock,
  LogOut,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Shared Account Layout
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const navLinks = [
  { href: '/account',            icon: User,        label: 'My Profile',  badge: '' },
  { href: '/account/orders',     icon: ShoppingBag, label: 'My Orders',   badge: '3' },
  { href: '/account/wishlist',   icon: Heart,       label: 'Wishlist',    badge: '5' },
  { href: '/account/addresses',  icon: MapPin,      label: 'Addresses',   badge: '' },
  { href: '#',                   icon: Lock,        label: 'Change Password', badge: '' },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();

  const handleSignOut = () => {
    toast.success('Signed out successfully');
    router.push('/login');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Mobile horizontal tabs */}
      <div className="md:hidden flex gap-2 overflow-x-auto hide-scrollbar mb-6 py-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full whitespace-nowrap text-[13px] font-medium transition-colors flex-shrink-0 ${
                isActive
                  ? 'bg-brand-orange text-white'
                  : 'bg-white text-brand-gray hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <Icon size={14} />
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="hidden md:block md:col-span-1">
          <div className="bg-white rounded-xl shadow-card p-5 sticky top-24">
            {/* User Info */}
            <div className="text-center pb-5 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto">
                <span className="text-brand-orange font-heading font-bold text-[28px]">AH</span>
              </div>
              <p className="font-heading font-semibold text-brand-black mt-3">Ali Hassan</p>
              <p className="text-[12px] text-brand-gray mt-0.5">+92 300 0000000</p>
            </div>

            {/* Nav */}
            <nav className="mt-4 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium transition-all ${
                      isActive
                        ? 'bg-orange-50 text-brand-orange'
                        : 'text-brand-gray hover:text-brand-black hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="ml-auto bg-brand-orange text-white rounded-full px-2 py-0.5 text-[10px] font-bold">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}

              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[14px] font-medium text-feedback-error hover:bg-red-50 transition-colors mt-2 pt-4 border-t border-gray-100"
              >
                <LogOut size={18} className="flex-shrink-0" />
                Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:col-span-3">{children}</main>
      </div>
    </div>
  );
}

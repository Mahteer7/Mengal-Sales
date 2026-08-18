'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  Settings,
  LogOut,
} from 'lucide-react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Admin Sidebar — fixed left navigation
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const navLinks = [
  { href: '/admin', label: 'Dashboard', icon: BarChart2 },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag, badge: 12 },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/revenue', label: 'Revenue', icon: TrendingUp },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-60 bg-brand-black text-gray-400 h-screen flex flex-col sticky top-0 left-0 shrink-0 orange-scrollbar overflow-y-auto">
      {/* Logo */}
      <div className="px-5 pt-6 pb-4">
        <Link href="/admin" className="flex items-center gap-1.5">
          <span className="text-brand-orange font-heading font-extrabold text-xl tracking-tight">
            MENGAL
          </span>
          <span className="text-white font-heading font-bold text-xl tracking-tight">
            SALES
          </span>
        </Link>
        <p className="text-[12px] leading-[1.5] text-gray-500 mt-1">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`
                flex items-center gap-3 px-4 py-2.5 rounded-lg mx-2 my-0.5
                text-[14px] leading-[1.6] font-medium transition-all
                ${
                  active
                    ? 'bg-brand-orange text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }
              `}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1">{link.label}</span>
              {link.badge && (
                <span
                  className={`
                    text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[22px] text-center leading-none
                    ${active ? 'bg-white/20 text-white' : 'bg-brand-orange/15 text-brand-orange'}
                  `}
                >
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/10 px-4 py-4 space-y-3">
        {/* Admin user row */}
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-heading font-bold text-[14px]">
            A
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-medium text-white truncate">Admin</p>
            <p className="text-[12px] leading-[1.5] text-gray-500 truncate">mengalsales.pk</p>
          </div>
        </div>

        {/* Logout */}
        <button className="flex items-center gap-2 px-1 py-1.5 text-red-400 hover:text-red-300 transition-colors text-[14px] leading-[1.6] font-medium w-full">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Admin Layout — sidebar + main content
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}

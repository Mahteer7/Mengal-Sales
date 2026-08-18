'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingBag, Package, Users } from 'lucide-react';
import { mockOrders, mockProducts } from '@/lib/mockData';
import { formatPrice, formatDateLong, formatDate } from '@/lib/utils';
import { scaleIn } from '@/lib/animations';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Admin Dashboard
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const stats = [
  { label: 'Total Revenue', value: '₨ 4,24,800', trend: '+12%', trendUp: true, icon: TrendingUp, color: 'orange' },
  { label: 'Total Orders',  value: '1,248',       trend: '+8%',  trendUp: true, icon: ShoppingBag, color: 'blue' },
  { label: 'Products',      value: '96',          trend: '+3',   trendUp: true, icon: Package,     color: 'green' },
  { label: 'Customers',     value: '843',         trend: '+18%', trendUp: true, icon: Users,       color: 'purple' },
];

const colorMap: Record<string, { bg: string; icon: string }> = {
  orange: { bg: 'bg-orange-100', icon: 'text-orange-600' },
  blue:   { bg: 'bg-blue-100',   icon: 'text-blue-600' },
  green:  { bg: 'bg-green-100',  icon: 'text-green-600' },
  purple: { bg: 'bg-purple-100', icon: 'text-purple-600' },
};

function statusBadge(status: string) {
  switch (status) {
    case 'placed':     return <Badge variant="info"      label="Pending"    size="sm" />;
    case 'dispatched': return <Badge variant="cod"       label="Dispatched" size="sm" />;
    case 'delivered':  return <Badge variant="success"   label="Delivered"  size="sm" />;
    case 'cancelled':  return <Badge variant="out-stock" label="Cancelled"  size="sm" />;
    default:           return <Badge variant="info"      label={status}     size="sm" />;
  }
}

const topProducts = mockProducts.slice(0, 5).map((p, i) => ({
  ...p,
  sold: [324, 218, 187, 142, 109][i],
  revenue: [4 * 324, 3 * 218, 2 * 187, 4 * 142, 2 * 109].map(v => v * 1000)[i],
}));

// Repeat orders 3× for display
const displayOrders = [...mockOrders, ...mockOrders, ...mockOrders].slice(0, 5);

export default function AdminDashboardPage() {
  return (
    <div className="p-6 md:p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-[32px] font-bold text-brand-black">Dashboard</h1>
        <p className="text-brand-gray text-[14px] mt-1">{formatDateLong(new Date())}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const colors = colorMap[stat.color];
          return (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: idx * 0.08 }}
              className="bg-white rounded-xl shadow-card p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[11px] text-brand-gray uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                  <p className="font-heading font-bold text-[28px] text-brand-black mt-1 leading-tight">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                  <Icon size={20} className={colors.icon} />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1">
                <TrendingUp size={12} className="text-feedback-success" />
                <span className="text-[12px] font-medium text-feedback-success">
                  {stat.trend} this week
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-8 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-brand-black text-[18px]">Recent Orders</h2>
          <Link href="/admin/orders" className="text-brand-orange text-[14px] font-medium hover:underline">
            View all →
          </Link>
        </div>
        <table className="w-full text-left min-w-[700px]">
          <thead>
            <tr className="bg-gray-50 text-[11px] text-brand-gray uppercase tracking-wider">
              <th className="px-4 py-3 rounded-l-lg">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 rounded-r-lg">Action</th>
            </tr>
          </thead>
          <tbody>
            {displayOrders.map((order, idx) => (
              <tr key={`${order.id}-${idx}`} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-mono text-[13px] text-brand-black">{order.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange font-bold text-[11px]">
                      {order.shippingAddress.fullName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-brand-black">{order.shippingAddress.fullName}</p>
                      <p className="text-[11px] text-brand-gray">{order.shippingAddress.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[13px] text-brand-gray">{order.items.length} items</td>
                <td className="px-4 py-3 font-semibold text-brand-orange text-[13px]">{formatPrice(order.totalAmount)}</td>
                <td className="px-4 py-3">
                  <span className="bg-gray-100 text-brand-gray text-[11px] px-2 py-1 rounded-full font-medium uppercase">
                    {order.paymentMethod}
                  </span>
                </td>
                <td className="px-4 py-3">{statusBadge(order.orderStatus)}</td>
                <td className="px-4 py-3">
                  <Button variant="outline" size="sm">View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h2 className="font-semibold text-brand-black text-[18px] mb-4">Top Products</h2>
        <div className="space-y-4">
          {topProducts.map((p, idx) => (
            <div key={p.id} className="flex items-center gap-4">
              <span className="w-6 font-bold text-brand-gray text-[14px]">{idx + 1}</span>
              <Image src={p.images[0]} alt={p.name} width={40} height={40}
                className="rounded-lg object-cover bg-gray-50 border border-gray-100 flex-shrink-0" />
              <p className="flex-1 font-medium text-[14px] text-brand-black line-clamp-1">{p.name}</p>
              <span className="text-[12px] text-brand-gray">{p.sold} sold</span>
              <span className="font-semibold text-brand-orange text-[13px] ml-2">
                {formatPrice(p.sold * (p.salePrice || p.price))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

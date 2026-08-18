'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ChevronDown } from 'lucide-react';
import AccountLayout from '@/components/account/AccountLayout';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { mockOrders } from '@/lib/mockData';
import { formatDate, formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/components/ui/Toast';

const STATUS_TABS = ['All', 'placed', 'dispatched', 'delivered', 'cancelled'] as const;

function statusBadge(status: string) {
  switch (status) {
    case 'placed':     return <Badge variant="info"      label="Pending"    />;
    case 'dispatched': return <Badge variant="cod"       label="Dispatched" />;
    case 'delivered':  return <Badge variant="success"   label="Delivered"  />;
    case 'cancelled':  return <Badge variant="out-stock" label="Cancelled"  />;
    default:           return <Badge variant="info"      label={status}     />;
  }
}

function OrderCard({ order }: { order: typeof mockOrders[0] }) {
  const [expanded, setExpanded] = useState(false);
  const toast = useToast();
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const handleReorder = () => {
    order.items.forEach((item) =>
      addItem({ productId: item.productId, name: item.name, price: item.price, image: item.image, slug: item.slug })
    );
    toast.success('Items added to cart!');
    openDrawer();
  };

  const shipping = 200;
  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="bg-white rounded-xl shadow-card p-5 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="font-semibold text-brand-black text-[15px]">{order.id}</p>
          <p className="text-[12px] text-brand-gray mt-0.5">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          {statusBadge(order.orderStatus)}
          <Link href={`/track?id=${order.id}`}>
            <Button variant="outline" size="sm">Track</Button>
          </Link>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 text-brand-gray hover:text-brand-black"
          >
            <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={18} />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Collapsed summary */}
      <div className="mt-3 flex items-center justify-between">
        <div>
          <p className="text-[14px] text-brand-gray">
            {order.items.length} items · {formatPrice(order.totalAmount)}
          </p>
          <p className="text-[13px] text-brand-gray mt-0.5">
            including {order.items[0]?.name}...
          </p>
        </div>
        <span className="bg-gray-100 text-brand-gray text-[12px] px-3 py-1 rounded-full font-medium">
          {order.paymentMethod.toUpperCase()}
        </span>
      </div>

      {/* Expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-gray-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 py-2">
                  <Image src={item.image} alt={item.name} width={48} height={48}
                    className="rounded-lg object-cover bg-gray-50 border border-gray-100 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-[14px] text-brand-black">{item.name}</p>
                    <p className="text-[12px] text-brand-gray">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-brand-orange text-[14px]">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}

              <div className="bg-brand-light rounded-lg p-4 mt-3 space-y-2">
                <div className="flex justify-between text-[14px]">
                  <span className="text-brand-gray">Subtotal</span>
                  <span className="text-brand-black font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[14px]">
                  <span className="text-brand-gray">Shipping</span>
                  <span className="text-brand-black font-medium">{formatPrice(shipping)}</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between font-bold">
                  <span className="text-brand-black">Total</span>
                  <span className="text-brand-orange">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>

              <Button variant="primary" size="sm" className="mt-3" onClick={handleReorder}>
                Reorder
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filtered = activeFilter === 'All'
    ? mockOrders
    : mockOrders.filter((o) => o.orderStatus === activeFilter);

  return (
    <AccountLayout>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="font-heading text-[28px] font-bold text-brand-black">My Orders</h1>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-6 pb-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors capitalize ${
              activeFilter === tab
                ? 'bg-brand-orange text-white'
                : 'bg-white border border-gray-200 text-brand-gray hover:border-brand-orange hover:text-brand-orange'
            }`}
          >
            {tab === 'placed' ? 'Pending' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-card">
          <Package size={56} className="mx-auto text-gray-200" />
          <p className="font-heading text-[20px] font-bold text-brand-black mt-4">
            No {activeFilter} orders
          </p>
          <Link href="/products" className="mt-4 inline-block">
            <Button variant="primary">Start Shopping</Button>
          </Link>
        </div>
      ) : (
        filtered.map((order) => <OrderCard key={order.id} order={order} />)
      )}
    </AccountLayout>
  );
}

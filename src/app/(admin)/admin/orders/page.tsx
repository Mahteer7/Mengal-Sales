'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Download } from 'lucide-react';
import { mockOrders } from '@/lib/mockData';
import { formatDate, formatPrice } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import { useToast } from '@/components/ui/Toast';

const STATUS_OPTIONS = ['All', 'placed', 'dispatched', 'delivered', 'cancelled'];
const STATUS_FLOW = ['placed', 'confirmed', 'processing', 'dispatched', 'delivered'];

function statusBadge(status: string) {
  switch (status) {
    case 'placed':     return <Badge variant="info"      label="Pending"    size="sm" />;
    case 'dispatched': return <Badge variant="cod"       label="Dispatched" size="sm" />;
    case 'delivered':  return <Badge variant="success"   label="Delivered"  size="sm" />;
    case 'cancelled':  return <Badge variant="out-stock" label="Cancelled"  size="sm" />;
    default:           return <Badge variant="info"      label={status}     size="sm" />;
  }
}

export default function AdminOrdersPage() {
  const toast = useToast();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>(() =>
    Object.fromEntries(mockOrders.map((o) => [o.id, o.orderStatus]))
  );
  const [statusDropdown, setStatusDropdown] = useState<string | null>(null);

  const allOrders = [...mockOrders, ...mockOrders, ...mockOrders].map((o, i) => ({
    ...o,
    id: i === 0 ? o.id : `${o.id}-${i}`,
  }));

  const filtered = allOrders.filter((o) => {
    const st = orderStatuses[o.id] || o.orderStatus;
    const matchStatus = statusFilter === 'All' || st === statusFilter;
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.shippingAddress.phone.includes(search);
    return matchStatus && matchSearch;
  });

  const toggleSelect = (id: string) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  const toggleAll = () =>
    setSelected(selected.length === filtered.length ? [] : filtered.map((o) => o.id));

  const handleBulkDispatch = () => {
    setOrderStatuses((prev) => {
      const next = { ...prev };
      selected.forEach((id) => { next[id] = 'dispatched'; });
      return next;
    });
    toast.success(`${selected.length} orders marked as Dispatched`);
    setSelected([]);
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrderStatuses((prev) => ({ ...prev, [orderId]: newStatus }));
    setStatusDropdown(null);
    toast.success('Status updated!');
  };

  return (
    <div className="p-6 md:p-8 min-h-screen bg-gray-50">
      <div className="mb-6">
        <h1 className="font-heading text-[28px] font-bold text-brand-black">Orders Management</h1>
      </div>

      <div className="bg-white rounded-xl shadow-card p-4 mb-5 flex flex-wrap gap-3 items-center">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white"
        >
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s === 'placed' ? 'Pending' : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white" />
        <input type="date" className="border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white" />
        <div className="flex-1 min-w-[200px]">
          <input
            placeholder="Search by Order ID or Phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange"
          />
        </div>
        <Button variant="outline" size="sm" icon={<Download size={16} />}>Export CSV</Button>
      </div>

      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="bg-orange-50 border border-brand-orange/20 rounded-xl px-4 py-3 flex items-center gap-4 mb-4 overflow-hidden"
          >
            <span className="text-[14px] font-medium text-brand-black">{selected.length} orders selected</span>
            <Button variant="primary" size="sm" onClick={handleBulkDispatch}>Mark as Dispatched</Button>
            <button onClick={() => setSelected([])} className="text-[13px] text-brand-gray hover:text-brand-black ml-auto">Clear</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-[11px] text-brand-gray uppercase tracking-wider border-b border-gray-100">
                <th className="px-4 py-3">
                  <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll} className="accent-brand-orange" />
                </th>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => {
                const currentStatus = orderStatuses[order.id] || order.orderStatus;
                const isExpanded = expanded === order.id;
                return (
                  <React.Fragment key={order.id}>
                    <tr
                      className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => setExpanded(isExpanded ? null : order.id)}
                    >
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={selected.includes(order.id)}
                          onChange={() => toggleSelect(order.id)} className="accent-brand-orange" />
                      </td>
                      <td className="px-4 py-3 font-mono text-[13px] text-brand-black">{order.id}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange text-[11px] font-bold">
                            {order.shippingAddress.fullName.slice(0, 2).toUpperCase()}
                          </div>
                          <p className="text-[13px] font-medium text-brand-black">{order.shippingAddress.fullName}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[13px] text-brand-gray">{formatDate(order.createdAt)}</td>
                      <td className="px-4 py-3 text-[13px] text-brand-gray">{order.items.length}</td>
                      <td className="px-4 py-3 font-semibold text-brand-orange text-[13px]">{formatPrice(order.totalAmount)}</td>
                      <td className="px-4 py-3">
                        <span className="bg-gray-100 text-brand-gray text-[11px] px-2 py-0.5 rounded-full font-medium uppercase">{order.paymentMethod}</span>
                      </td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="relative">
                          <button
                            onClick={() => setStatusDropdown(statusDropdown === order.id ? null : order.id)}
                            className="flex items-center gap-1"
                          >
                            {statusBadge(currentStatus)}
                            <ChevronDown size={12} className="text-brand-gray" />
                          </button>
                          <AnimatePresence>
                            {statusDropdown === order.id && (
                              <motion.div
                                initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                                className="absolute z-20 top-full mt-1 left-0 bg-white border border-gray-200 rounded-xl shadow-card min-w-[160px]"
                              >
                                {STATUS_FLOW.map((s) => (
                                  <button key={s} onClick={() => handleStatusChange(order.id, s)}
                                    className="w-full text-left px-4 py-2 text-[13px] hover:bg-orange-50 hover:text-brand-orange capitalize transition-colors">
                                    {s}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <ChevronDown size={16} className={`text-brand-gray transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={9} className="bg-orange-50/50 px-6 py-4 border-b border-gray-100">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <p className="font-semibold text-brand-black text-[14px] mb-2">Shipping Address</p>
                              <p className="text-[13px] text-brand-gray">{order.shippingAddress.fullName}</p>
                              <p className="text-[13px] text-brand-gray">{order.shippingAddress.phone}</p>
                              <p className="text-[13px] text-brand-gray mt-1">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.province}</p>
                            </div>
                            <div>
                              <p className="font-semibold text-brand-black text-[14px] mb-2">Items</p>
                              {order.items.map((item) => (
                                <div key={item.id} className="flex items-center gap-2 mb-2">
                                  <Image src={item.image} alt={item.name} width={32} height={32} className="rounded object-cover" />
                                  <p className="text-[13px] text-brand-black flex-1 line-clamp-1">{item.name}</p>
                                  <p className="text-[13px] font-semibold text-brand-orange">{formatPrice(item.price * item.quantity)}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

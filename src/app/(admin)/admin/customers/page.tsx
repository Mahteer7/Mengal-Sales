'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, Repeat, Search } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { scaleIn } from '@/lib/animations';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Admin Customers Management
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const stats = [
  { label: 'Total Customers',  value: '843', icon: Users, color: 'blue' },
  { label: 'New This Month',   value: '68',  icon: UserPlus, color: 'green' },
  { label: 'Repeat Customers', value: '312', icon: Repeat, color: 'orange' },
];

const colorMap: Record<string, { bg: string; icon: string }> = {
  blue:   { bg: 'bg-blue-100',   icon: 'text-blue-600' },
  green:  { bg: 'bg-green-100',  icon: 'text-green-600' },
  orange: { bg: 'bg-orange-100', icon: 'text-orange-600' },
};

const mockCustomers = [
  { id: 'CUST-001', name: 'Ali Hassan',      phone: '03001234567', city: 'Lahore',      orders: 5, spent: '₨ 12,450', joined: '2026-01-15' },
  { id: 'CUST-002', name: 'Fatima Malik',    phone: '03219876543', city: 'Karachi',     orders: 2, spent: '₨ 4,800',  joined: '2026-03-22' },
  { id: 'CUST-003', name: 'Usman Ahmed',     phone: '03451122334', city: 'Quetta',      orders: 1, spent: '₨ 1,299',  joined: '2026-04-10' },
  { id: 'CUST-004', name: 'Ayesha Khan',     phone: '03339988776', city: 'Islamabad',   orders: 8, spent: '₨ 35,600', joined: '2025-11-05' },
  { id: 'CUST-005', name: 'Bilal Qureshi',   phone: '03125544332', city: 'Multan',      orders: 3, spent: '₨ 8,900',  joined: '2026-02-18' },
  { id: 'CUST-006', name: 'Zainab Tariq',    phone: '03056677889', city: 'Peshawar',    orders: 4, spent: '₨ 15,200', joined: '2025-12-30' },
  { id: 'CUST-007', name: 'Kamran Ali',      phone: '03224455667', city: 'Rawalpindi',  orders: 1, spent: '₨ 2,499',  joined: '2026-04-25' },
  { id: 'CUST-008', name: 'Sana Sheikh',     phone: '03312233445', city: 'Hyderabad',   orders: 2, spent: '₨ 5,100',  joined: '2026-03-05' },
  { id: 'CUST-009', name: 'Omar Farooq',     phone: '03448899001', city: 'Faisalabad',  orders: 6, spent: '₨ 22,800', joined: '2025-10-12' },
  { id: 'CUST-010', name: 'Hira Raza',       phone: '03117766554', city: 'Gujranwala',  orders: 1, spent: '₨ 899',    joined: '2026-05-01' },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = mockCustomers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 min-h-screen bg-gray-50">
      <div className="mb-6">
        <h1 className="font-heading text-[28px] font-bold text-brand-black">Customers</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const colors = colorMap[stat.color];
          return (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-card p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[12px] text-brand-gray uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                  <p className="font-heading font-bold text-[28px] text-brand-black mt-1 leading-tight">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                  <Icon size={24} className={colors.icon} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="max-w-md relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search by name, phone, or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 text-[11px] text-brand-gray uppercase tracking-wider border-b border-gray-100">
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Total Spent</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-black text-[11px] font-bold">
                        {c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-brand-black">{c.name}</p>
                        <p className="text-[11px] text-brand-gray">{c.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-brand-gray">{c.phone}</td>
                  <td className="px-4 py-3 text-[13px] text-brand-gray">{c.city}</td>
                  <td className="px-4 py-3">
                    <span className="bg-orange-100 text-brand-orange text-[12px] font-semibold px-2.5 py-1 rounded-full">
                      {c.orders}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-brand-orange text-[13px]">{c.spent}</td>
                  <td className="px-4 py-3 text-[12px] text-brand-gray">{formatDate(c.joined)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

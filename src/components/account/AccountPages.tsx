'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Plus, Pencil, Trash2 } from 'lucide-react';
import AccountLayout from '@/components/account/AccountLayout';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import { mockProducts } from '@/lib/mockData';
import { staggerItem, staggerContainer } from '@/lib/animations';
import { useWishlistStore } from '@/store/wishlistStore';

/* ─────────────────── Wishlist Page ─────────────────── */
export function WishlistPage() {
  const { items: wishlistIds } = useWishlistStore();
  const wishlistedProducts = mockProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <AccountLayout>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="font-heading text-[28px] font-bold text-brand-black">My Wishlist</h1>
        <span className="bg-orange-100 text-brand-orange text-[12px] font-bold px-2.5 py-1 rounded-full">
          {wishlistedProducts.length}
        </span>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-card">
          <Heart size={64} className="mx-auto text-gray-200" />
          <h2 className="font-heading text-[22px] font-bold text-brand-black mt-4">
            Your wishlist is empty
          </h2>
          <p className="text-brand-gray text-[14px] mt-2">Save products you love for later</p>
          <Link href="/products" className="mt-5 inline-block">
            <Button variant="primary">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {wishlistedProducts.map((p) => (
            <motion.div key={p.id} variants={staggerItem} className="relative group">
              <ProductCard {...p} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AccountLayout>
  );
}

/* ─────────────────── Addresses Page ─────────────────── */

const mockAddresses = [
  {
    id: 'addr1',
    label: 'Home',
    isDefault: true,
    name: 'Ali Hassan',
    phone: '+92 300 1234567',
    street: 'House 14, Block D, Johar Town',
    city: 'Lahore',
    province: 'Punjab',
  },
  {
    id: 'addr2',
    label: 'Office',
    isDefault: false,
    name: 'Ali Hassan',
    phone: '+92 300 1234567',
    street: 'Office 302, Plaza 7, Blue Area',
    city: 'Islamabad',
    province: 'ICT',
  },
];

export function AddressesPage() {
  const [addresses, setAddresses] = useState(mockAddresses);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [label, setLabel] = useState('Home');

  const handleDelete = (id: string) => setAddresses((a) => a.filter((addr) => addr.id !== id));
  const handleSetDefault = (id: string) =>
    setAddresses((a) => a.map((addr) => ({ ...addr, isDefault: addr.id === id })));

  const openAdd = () => {
    setEditingId(null);
    setLabel('Home');
    setShowModal(true);
  };

  const openEdit = (id: string) => {
    setEditingId(id);
    const addr = addresses.find((a) => a.id === id);
    if (addr) setLabel(addr.label);
    setShowModal(true);
  };

  return (
    <AccountLayout>
      <h1 className="font-heading text-[28px] font-bold text-brand-black mb-6">
        Saved Addresses
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-white rounded-xl shadow-card p-5">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-orange-100 text-brand-orange text-[12px] font-semibold px-3 py-1 rounded-full">
                  {addr.label}
                </span>
                {addr.isDefault && <Badge variant="success" label="Default" size="sm" />}
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(addr.id)} className="p-1 text-brand-gray hover:text-brand-black">
                  <Pencil size={16} />
                </button>
                <button onClick={() => handleDelete(addr.id)} className="p-1 text-brand-gray hover:text-feedback-error">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="font-semibold text-brand-black text-[15px]">{addr.name}</p>
            <p className="text-[13px] text-brand-gray mt-0.5">{addr.phone}</p>
            <p className="text-[13px] text-brand-gray mt-1">
              {addr.street}, {addr.city}, {addr.province}
            </p>
            {!addr.isDefault && (
              <button
                onClick={() => handleSetDefault(addr.id)}
                className="mt-3 text-[13px] text-brand-orange hover:underline font-medium"
              >
                Set as Default
              </button>
            )}
          </div>
        ))}

        {/* Add Card */}
        <button
          onClick={openAdd}
          className="border-2 border-dashed border-gray-200 rounded-xl min-h-[150px] flex flex-col items-center justify-center cursor-pointer hover:border-brand-orange hover:bg-orange-50 transition-all group"
        >
          <Plus size={32} className="text-gray-300 group-hover:text-brand-orange transition-colors" />
          <span className="text-brand-gray group-hover:text-brand-orange text-[14px] font-medium mt-2 transition-colors">
            Add New Address
          </span>
        </button>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? 'Edit Address' : 'Add New Address'}
        size="md"
      >
        <div className="space-y-4 pb-2">
          <Input label="Full Name" placeholder="Ali Hassan" />
          <Input label="Phone" iconPrefix="+92" placeholder="3001234567" />
          <Input label="Street Address" placeholder="House 123, Block A, Phase 1" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" placeholder="Lahore" />
            <div>
              <label className="block text-[14px] font-medium text-brand-black mb-1.5">Province</label>
              <select className="w-full px-4 py-3 rounded-md border border-gray-300 text-[14px] bg-white focus:outline-none focus:border-brand-orange">
                <option value="">Select</option>
                <option>Punjab</option>
                <option>Sindh</option>
                <option>KPK</option>
                <option>Balochistan</option>
                <option>ICT</option>
              </select>
            </div>
          </div>
          <Input label="Postal Code (Optional)" placeholder="54000" />
          <div className="flex gap-3 mt-2">
            <Button variant="ghost" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button variant="primary" onClick={() => setShowModal(false)} className="flex-1">Save Address</Button>
          </div>
        </div>
      </Modal>
    </AccountLayout>
  );
}

/* ─────────────────── Default Exports ─────────────────── */
// These are exported from the same file to avoid token limits; the individual page files just re-export them.
export default WishlistPage;

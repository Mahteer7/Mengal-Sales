'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Pencil, Trash2, UploadCloud, Plus, X, Search } from 'lucide-react';
import { mockProducts } from '@/lib/mockData';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Admin Products Management
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');

  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);

  const categories = ['All', ...Array.from(new Set(mockProducts.map((p) => p.category)))];

  const filtered = mockProducts.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'All' || p.category === categoryFilter;
    const matchStock =
      stockFilter === 'All'
        ? true
        : stockFilter === 'In Stock'
        ? p.stock > 0
        : p.stock === 0;
    return matchSearch && matchCategory && matchStock;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setSpecs([{ key: '', value: '' }]);
    setShowModal(true);
  };

  const openEditModal = (product: any) => {
    setEditingProduct(product);
    const initialSpecs = product.specs
      ? Object.entries(product.specs).map(([key, value]) => ({ key, value: String(value) }))
      : [{ key: '', value: '' }];
    setSpecs(initialSpecs);
    setShowModal(true);
  };

  const handleAddSpec = () => setSpecs([...specs, { key: '', value: '' }]);
  const handleRemoveSpec = (idx: number) => setSpecs(specs.filter((_, i) => i !== idx));
  const handleSpecChange = (idx: number, field: 'key' | 'value', val: string) => {
    const next = [...specs];
    next[idx][field] = val;
    setSpecs(next);
  };

  return (
    <div className="p-6 md:p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-heading text-[28px] font-bold text-brand-black">Products</h1>
        <Button variant="primary" onClick={openAddModal}>Add Product</Button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-card p-4 mb-5 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[200px] relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white"
        >
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange bg-white"
        >
          <option value="All">All Stock</option>
          <option value="In Stock">In Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-[11px] text-brand-gray uppercase tracking-wider border-b border-gray-100">
                <th className="px-4 py-3">Image</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <Image src={p.images[0]} alt={p.name} width={48} height={48} className="rounded-lg object-cover bg-gray-50 border border-gray-100" />
                  </td>
                  <td className="px-4 py-3 font-medium text-[13px] text-brand-black line-clamp-2 max-w-[200px]">{p.name}</td>
                  <td className="px-4 py-3 text-[13px] text-brand-gray">{p.category}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-semibold text-brand-orange text-[13px]">{formatPrice(p.salePrice || p.price)}</span>
                      {p.salePrice && <span className="text-[11px] text-gray-400 line-through">{formatPrice(p.price)}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-semibold text-[13px] ${p.stock > 10 ? 'text-feedback-success' : p.stock > 0 ? 'text-brand-amber' : 'text-feedback-error'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {p.stock > 0 ? (
                      <span className="bg-green-100 text-green-700 text-[11px] px-2 py-0.5 rounded-full font-medium">Active</span>
                    ) : (
                      <span className="bg-red-100 text-red-700 text-[11px] px-2 py-0.5 rounded-full font-medium">Out of Stock</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEditModal(p)} className="p-1.5 text-brand-gray hover:text-brand-black rounded-md hover:bg-gray-200">
                        <Pencil size={16} />
                      </button>
                      <button className="p-1.5 text-brand-gray hover:text-feedback-error rounded-md hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        size="lg"
      >
        <div className="max-h-[70vh] overflow-y-auto px-1 hide-scrollbar">
          <div className="space-y-5 pb-4">
            <Input label="Product Name" placeholder="e.g. Wireless Earbuds" defaultValue={editingProduct?.name} />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium text-brand-black mb-1.5">Category</label>
                <select className="w-full px-4 py-3 rounded-md border border-gray-300 text-[14px] bg-white focus:outline-none focus:border-brand-orange" defaultValue={editingProduct?.category || ''}>
                  <option value="" disabled>Select Category</option>
                  {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <Input label="Stock" type="number" placeholder="0" defaultValue={editingProduct?.stock} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Original Price (₨)" type="number" placeholder="0" defaultValue={editingProduct?.price} />
              <Input label="Sale Price (₨) - Optional" type="number" placeholder="0" defaultValue={editingProduct?.salePrice} />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-brand-black mb-1.5">Description</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-md border border-gray-300 text-[14px] focus:outline-none focus:border-brand-orange resize-none" defaultValue={editingProduct?.description} />
            </div>
            
            <div>
              <label className="block text-[14px] font-medium text-brand-black mb-1.5">Images</label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-brand-orange hover:bg-orange-50 transition-all bg-gray-50">
                <UploadCloud size={32} className="text-gray-400 mb-2" />
                <p className="text-[14px] font-medium text-brand-black">Drag & drop or click to upload</p>
                <p className="text-[12px] text-brand-gray mt-1">PNG, JPG, WEBP up to 5MB</p>
              </div>
            </div>

            {/* Specs Builder */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[14px] font-medium text-brand-black">Specifications</label>
                <button onClick={handleAddSpec} className="text-[13px] text-brand-orange font-medium flex items-center gap-1">
                  <Plus size={14} /> Add Spec
                </button>
              </div>
              <div className="space-y-2">
                {specs.map((spec, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input placeholder="Key (e.g. Material)" value={spec.key} onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange" />
                    <input placeholder="Value (e.g. Silicone)" value={spec.value} onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                      className="flex-[2] border border-gray-300 rounded-md px-3 py-2 text-[14px] focus:outline-none focus:border-brand-orange" />
                    <button onClick={() => handleRemoveSpec(idx)} className="p-2 text-gray-400 hover:text-feedback-error"><X size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
          <Button variant="ghost" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
          <Button variant="primary" onClick={() => setShowModal(false)} className="flex-1">Save Product</Button>
        </div>
      </Modal>
    </div>
  );
}

"use client";

import React, { useState } from 'react';
import { X, Package, Tag, MapPin, Hash, Image as ImageIcon } from 'lucide-react';
import Button from '@/components/ui/Button';

// Define the shape of an Item for type safety
export interface Item {
  name: string;
  image: string;
  model: string;
  type: string;
  store: string;
  amount: string;
  project: string;
  account: 'Activated' | 'Deactivated';
}

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: Item) => void;
}

const AddItemModal = ({ isOpen, onClose, onAdd }: AddItemModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    type: 'Electronics',
    store: 'HQ Main Store',
    amount: '',
    project: 'Internal',
    image: '',
    account: 'Activated' as const
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the item with the correct types
    const newItem: Item = {
      ...formData,
      amount: `${formData.amount} pcs`, // Ensuring it matches your table format
    };

    onAdd(newItem);
    
    // Reset form
    setFormData({ 
      name: '', 
      model: '', 
      type: 'Electronics', 
      store: 'HQ Main Store', 
      amount: '', 
      project: 'Internal', 
      image: '', 
      account: 'Activated' 
    });
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
        onClick={onClose} 
      />
      
      {/* Content */}
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-surface-200">
          <div>
            <h2 className="text-xl font-bold text-foreground">Add New Item</h2>
            <p className="text-xs text-muted-foreground">Enter asset details to add to inventory</p>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="p-2 hover:bg-surface-100 rounded-full transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <Package size={14} /> Item Name
              </label>
              <input
                required
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-blue/20 outline-none"
                placeholder="e.g. MacBook Pro M3"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <Tag size={14} /> Model
              </label>
              <input
                required
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-blue/20 outline-none"
                placeholder="MBP-2024"
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <Hash size={14} /> Quantity
              </label>
              <input
                required
                type="number"
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-blue/20 outline-none"
                placeholder="0"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate">Category</label>
              <select 
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="Electronics">Electronics</option>
                <option value="Peripherals">Peripherals</option>
                <option value="Furniture">Furniture</option>
                <option value="Media Gear">Media Gear</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <MapPin size={14} /> Store
              </label>
              <select 
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none"
                value={formData.store}
                onChange={(e) => setFormData({...formData, store: e.target.value})}
              >
                <option value="HQ Main Store">HQ Main Store</option>
                <option value="Warehouse A">Warehouse A</option>
                <option value="Studio Store">Studio Store</option>
              </select>
            </div>

            <div className="col-span-2 space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <ImageIcon size={14} /> Image URL (Optional)
              </label>
              <input
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-blue/20 outline-none"
                placeholder="https://images.unsplash.com/..."
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
            </div>
          </div>

          <div className="p-6 bg-surface-50 border-t border-surface-200 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-5 py-2.5 text-sm font-bold text-accent-slate hover:bg-surface-200 rounded-xl transition-all"
            >
              Cancel
            </button>
            <Button type="submit" className="!w-auto !px-8">
              Save Item
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
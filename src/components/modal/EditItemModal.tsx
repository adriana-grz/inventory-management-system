"use client";

import React, { useState, useEffect } from 'react';
import { X, Package, Tag, Image as ImageIcon } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Item } from './AddItemModal';

interface EditItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (item: Item) => void;
  item: Item | null;
}

const EditItemModal = ({ isOpen, onClose, onUpdate, item }: EditItemModalProps) => {
  const [formData, setFormData] = useState<Item | null>(null);

  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  if (!isOpen || !formData) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Strict null check for the submit handler
    if (formData) {
      onUpdate(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-surface-200">
          <div>
            <h2 className="text-xl font-bold text-foreground">Edit Item</h2>
            <p className="text-xs text-muted-foreground">Modify asset information</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-100 rounded-full transition-colors">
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
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-blue/20" 
                value={formData.name} 
                
                onChange={(e) => setFormData((prev) => prev ? { ...prev, name: e.target.value } : null)} 
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <Tag size={14} /> Model
              </label>
              <input 
                required 
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-blue/20" 
                value={formData.model} 
                onChange={(e) => setFormData((prev) => prev ? { ...prev, model: e.target.value } : null)} 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">Status</label>
              <select 
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none" 
                value={formData.account} 
                onChange={(e) => setFormData((prev) => prev ? { 
                  ...prev, 
                  account: e.target.value as 'Activated' | 'Deactivated' 
                } : null)}
              >
                <option value="Activated">Activated</option>
                <option value="Deactivated">Deactivated</option>
              </select>
            </div>

            <div className="col-span-2 space-y-1.5">
              <label className="text-sm font-bold text-accent-slate flex items-center gap-2">
                <ImageIcon size={14} /> Image URL
              </label>
              <input 
                className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-blue/20" 
                value={formData.image || ''} 
                onChange={(e) => setFormData((prev) => prev ? { ...prev, image: e.target.value } : null)} 
              />
            </div>
          </div>

          <div className="p-6 bg-surface-50 border-t border-surface-200 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-accent-slate hover:bg-surface-200 rounded-xl">
              Cancel
            </button>
            <Button type="submit" className="!w-auto !px-8">Update Item</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItemModal;
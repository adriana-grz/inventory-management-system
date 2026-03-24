"use client";

import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import Button from '@/components/ui/Button';

// Define a strict type for your filters
export interface FilterState {
  category: string;
  location: string;
  status: string[];
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void; // Changed 'any' to 'FilterState'
}

const FilterModal = ({ isOpen, onClose, onApply }: FilterModalProps) => {
  // Local state to manage selections before applying
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    location: '',
    status: []
  });

  if (!isOpen) return null;

  const handleStatusChange = (status: string) => {
    setFilters(prev => ({
      ...prev,
      status: prev.status.includes(status)
        ? prev.status.filter(s => s !== status)
        : [...prev.status, status]
    }));
  };

  const resetFilters = () => {
    setFilters({ category: '', location: '', status: [] });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-200">
          <div>
            <h2 className="text-xl font-bold text-foreground">Filter Items</h2>
            <p className="text-xs text-muted-foreground">Refine your inventory view</p>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-surface-100 rounded-full transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-accent-slate">Category</label>
            <select 
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
            >
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Peripherals">Peripherals</option>
              <option value="Furniture">Furniture</option>
              <option value="Media Gear">Media Gear</option>
            </select>
          </div>

          {/* Location Filter */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-accent-slate">Store Location</label>
            <select 
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="w-full p-3 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
            >
              <option value="">All Stores</option>
              <option value="HQ Main Store">HQ Main Store</option>
              <option value="Warehouse A">Warehouse A</option>
              <option value="Studio Store">Studio Store</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-accent-slate">Status</label>
            <div className="grid grid-cols-2 gap-3">
              {['Activated', 'Deactivated'].map((status) => (
                <label key={status} className="flex items-center gap-3 p-3 border border-surface-200 rounded-xl cursor-pointer hover:bg-surface-50 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={filters.status.includes(status)}
                    onChange={() => handleStatusChange(status)}
                    className="w-4 h-4 rounded border-surface-300 text-primary-blue focus:ring-primary-blue" 
                  />
                  <span className="text-sm font-medium text-foreground">{status}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-surface-50 border-t border-surface-200 flex items-center justify-between gap-4">
          <button 
            type="button"
            className="flex items-center gap-2 text-sm font-bold text-rose-500 hover:text-rose-600 transition-colors"
            onClick={resetFilters}
          >
            <RotateCcw size={16} /> Reset
          </button>
          
          <div className="flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-bold text-accent-slate hover:bg-surface-200 rounded-xl transition-all"
            >
              Cancel
            </button>
            <Button 
              onClick={() => onApply(filters)} 
              className="!w-auto !px-6"
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
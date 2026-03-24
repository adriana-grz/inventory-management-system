"use client";

import React, { useState, useMemo } from 'react';
import { Search, Plus, Filter, LayoutGrid, Package, Pencil, Trash2 } from 'lucide-react';
import Header from '@/components/ui/Header';
import Pagination from '@/components/ui/Pagination';
import Button from '@/components/ui/Button'; 
import FilterModal, { FilterState } from '@/components/modal/FilterModal';
import AddItemModal, { Item } from '@/components/modal/AddItemModal';
import EditItemModal from '@/components/modal/EditItemModal';
import DeleteConfirmModal from '@/components/modal/DeleteConfirmModal';

const ItemsPage = () => {
  // --- State ---
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [activeFilters, setActiveFilters] = useState<FilterState>({
    category: '',
    location: '',
    status: []
  });

  // --- Dynamic Data ---
  const [allItems, setAllItems] = useState<Item[]>([
    { name: 'MacBook Pro M3', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop', model: 'MBP-2024', type: 'Electronics', store: 'HQ Main Store', amount: '12 pcs', project: 'Internal', account: 'Activated' },
    { name: 'Dell UltraSharp 27', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&h=100&fit=crop', model: 'U2723QE', type: 'Peripherals', store: 'Warehouse A', amount: '45 pcs', project: 'Tech Refresh', account: 'Activated' },
    { name: 'Ergonomic Chair', image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=100&h=100&fit=crop', model: 'HM-AERO', type: 'Furniture', store: 'HQ Main Store', amount: '8 pcs', project: 'Office Reno', account: 'Deactivated' },
    { name: 'Sony Alpha A7 IV', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=100&h=100&fit=crop', model: 'ILCE-7M4', type: 'Media Gear', store: 'Studio Store', amount: '3 pcs', project: 'Marketing', account: 'Activated' },
    { name: 'iPad Pro 12.9', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100&h=100&fit=crop', model: 'A2378', type: 'Tablets', store: 'Warehouse B', amount: '22 pcs', project: 'Sales Team', account: 'Activated' },
    { name: 'Standing Desk', image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=100&h=100&fit=crop', model: 'FLX-SD1', type: 'Furniture', store: 'HQ Main Store', amount: '15 pcs', project: 'Office Reno', account: 'Activated' },
    { name: 'Keychron K2 V2', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=100&h=100&fit=crop', model: 'K2-B1', type: 'Peripherals', store: 'Warehouse A', amount: '30 pcs', project: 'Internal', account: 'Deactivated' },
    { name: 'Focusrite Scarlett 2i2', image: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=100&h=100&fit=crop', model: 'SC-2I2', type: 'Media Gear', store: 'Studio Store', amount: '10 pcs', project: 'Marketing', account: 'Activated' },
  ]);

  // --- Logic ---
  const filteredItems = useMemo(() => {
    return allItems.filter(item => {
      const matchesCategory = !activeFilters.category || item.type === activeFilters.category;
      const matchesLocation = !activeFilters.location || item.store === activeFilters.location;
      const matchesStatus = activeFilters.status.length === 0 || activeFilters.status.includes(item.account);
      return matchesCategory && matchesLocation && matchesStatus;
    });
  }, [activeFilters, allItems]);

  const totalRecords = filteredItems.length;
  const totalPages = Math.ceil(totalRecords / pageSize);
  const itemsData = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // --- Handlers ---
  const handleToggleStatus = (indexInFiltered: number) => {
    // Find actual index in the main list to update state correctly
    const actualItem = itemsData[indexInFiltered];
    setAllItems(prev => prev.map(item => {
      if (item === actualItem) {
        return { ...item, account: item.account === 'Activated' ? 'Deactivated' : 'Activated' };
      }
      return item;
    }));
  };

  const handleApplyFilters = (filters: FilterState) => {
    setActiveFilters(filters);
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  const handleAddItem = (newItem: Item) => {
    setAllItems(prev => [newItem, ...prev]);
    setIsAddOpen(false);
  };

  const handleUpdateItem = (updatedItem: Item) => {
    setAllItems(prev => prev.map((item, i) => i === selectedIndex ? updatedItem : item));
    setIsEditOpen(false);
  };

  const handleConfirmDelete = () => {
    setAllItems(prev => prev.filter((_, i) => i !== selectedIndex));
    setIsDeleteOpen(false);
  };

  return (
    <div className="space-y-6 p-6 min-h-screen bg-normal-background">
      <Header>
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">All Items</h1>
          <p className="text-sm text-muted-foreground">Inventory and Asset Management</p>
        </div>
      </Header>

      {/* ACTION BAR */}
      <div className="bg-white p-4 rounded-2xl border border-surface-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input 
            type="text" 
            placeholder="Search Item Name, Model..." 
            className="w-full pl-10 pr-4 py-2 bg-surface-100 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all placeholder:text-muted-foreground"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button className="p-2 text-primary-blue hover:bg-surface-200 rounded-lg transition-colors">
            <LayoutGrid size={22} />
          </button>
          
          <Button onClick={() => setIsAddOpen(true)} className="!w-auto !py-2.5">
            <Plus size={18} /> Add Item
          </Button>

          <button 
            onClick={() => setIsFilterOpen(true)}
            className={`flex items-center gap-2 px-5 py-2.5 border rounded-xl text-sm font-medium transition-all ${
              activeFilters.category || activeFilters.location || activeFilters.status.length > 0
              ? 'border-primary-blue bg-primary-blue/5 text-primary-blue'
              : 'border-surface-200 text-accent-slate hover:bg-surface-100'
            }`}
          >
            <Filter size={18} /> Filter
          </button>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="table-container bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[1100px]">
            <thead>
              <tr className="bg-surface-100 border-b border-surface-200">
                <th className="p-4 w-12 text-center">
                  <input type="checkbox" className="rounded border-surface-200 text-primary-blue focus:ring-primary-blue" />
                </th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest w-[22%]">Item Detail</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest w-[18%]">Model</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest w-[15%]">Category</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest w-[18%]">Location</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest text-center w-[90px]">Stock</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest text-center w-[130px]">Status</th>
                <th className="px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest text-center w-[100px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {itemsData.length > 0 ? itemsData.map((item, idx) => (
                <tr key={idx} className="hover:bg-surface-100/50 transition-colors">
                  <td className="p-4 text-center">
                    <input type="checkbox" className="rounded border-surface-200 text-primary-blue" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-surface-200 bg-surface-100 shadow-sm">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <Package size={18} />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">{item.name}</div>
                        <div className="text-[10px] text-muted-foreground uppercase font-medium">{item.project}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-accent-slate font-medium truncate">{item.model}</td>
                  <td className="px-4 py-4">
                    <span className="text-[10px] font-semibold px-2 py-0.5 bg-surface-200 text-accent-slate rounded-md whitespace-nowrap uppercase">
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted-foreground truncate">{item.store}</td>
                  <td className="px-4 py-4 text-sm font-bold text-foreground text-center">{item.amount}</td>
                  <td className="px-4 py-4 text-center">
                    <button 
                      onClick={() => handleToggleStatus(idx)}
                      className={`status-badge text-[10px] py-1 px-3 rounded-full border transition-all hover:brightness-95 active:scale-95 w-28 text-center font-bold tracking-wider ${
                      item.account === 'Activated' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : 'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      {item.account.toUpperCase()}
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-1 opacity-100">
                      <button 
                        onClick={() => { setSelectedItem(item); setSelectedIndex(idx); setIsEditOpen(true); }}
                        className="p-1.5 text-primary-blue hover:bg-primary-blue/10 rounded-lg transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => { setSelectedItem(item); setSelectedIndex(idx); setIsDeleteOpen(true); }}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={8} className="px-4 py-20 text-center text-muted-foreground text-sm italic">
                    No items found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          totalRecords={totalRecords}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
        />
      </div>

      {/* Modals */}
      <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} onApply={handleApplyFilters} />
      <AddItemModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={handleAddItem} />
      <EditItemModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} onUpdate={handleUpdateItem} item={selectedItem} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleConfirmDelete} itemName={selectedItem?.name || ''} />
    </div>
  );
};

export default ItemsPage;
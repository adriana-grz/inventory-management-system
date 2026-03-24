"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, Plus, MoreHorizontal, 
  Download, Barcode, ArrowDownCircle, ArrowUpCircle, 
  Map, Boxes, AlertCircle, History
} from 'lucide-react';

const InventoryPage = () => {
  const [items] = useState([
    { id: "SKU-001", name: 'A4 Printing Paper (80gsm)', category: 'Stationery', stock: 145, unit: 'Reams', min: 20, status: 'Healthy', location: 'Warehouse A', value: 725.00 },
    { id: "SKU-042", name: 'Logitech K120 Keyboard', category: 'IT Peripherals', stock: 8, unit: 'Units', min: 10, status: 'Low Stock', location: 'IT Store', value: 120.00 },
    { id: "SKU-205", name: 'Black Toner (HP 85A)', category: 'IT Supplies', stock: 2, unit: 'Units', min: 5, status: 'Critical', location: 'HQ Store', value: 170.00 },
    { id: "SKU-088", name: 'Sanitizer Gel (500ml)', category: 'Utility', stock: 0, unit: 'Bottles', min: 10, status: 'Out of Stock', location: 'Janitor Closet', value: 0.00 },
    { id: "SKU-312", name: 'Duracell AA Batteries', category: 'General', stock: 210, unit: 'Packs', min: 25, status: 'Healthy', location: 'Front Desk', value: 420.00 },
  ]);

  return (
    <div className="flex min-h-screen bg-surface-100">

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        {/* --- HEADER (MATCHES DASHBOARD) --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Inventory
          </h1>
            <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
              Manage stock levels, SKUs, and warehouse distribution
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
              <Download size={16} className="text-muted-foreground" /> 
              <span>Export</span>
            </button>

            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(0,110,196,0.2)] active:scale-95">
              <Plus size={18} strokeWidth={2.5} />
              <span>Add New Item</span>
            </button>
          </div>
        </div>

        {/* --- SEARCH & QUICK STATS BAR --- */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by SKU, Name, or Location..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-surface-200 rounded-2xl text-sm focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all" 
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <div className="px-4 py-3 bg-white border border-surface-200 rounded-2xl flex items-center gap-2 shadow-sm">
                <Boxes size={16} className="text-primary-blue" />
                <span className="text-xs font-bold text-slate-700">1,284 <span className="text-muted-foreground uppercase">Units</span></span>
             </div>
             <div className="px-4 py-3 bg-white border border-surface-200 rounded-2xl flex items-center gap-2 shadow-sm">
                <AlertCircle size={16} className="text-amber-500" />
                <span className="text-xs font-bold text-slate-700">12 <span className="text-muted-foreground uppercase">Alerts</span></span>
             </div>
          </div>
        </div>

        {/* --- MAIN INVENTORY TABLE (Using your .table-container) --- */}
        <div className="table-container">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
                <th className="px-8 py-5">Item & SKU</th>
                <th className="px-6 py-5">Stock Level</th>
                <th className="px-6 py-5">Location</th>
                <th className="px-6 py-5">Unit Value</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-8 py-5 text-right">Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white">
              {items.map((item) => (
                <tr key={item.id} className="group hover:bg-surface-100/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-surface-100 rounded-xl flex items-center justify-center border border-surface-200 group-hover:bg-white transition-colors">
                        <Barcode size={18} className="text-muted-foreground" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-800 block leading-tight">{item.name}</span>
                        <span className="text-[10px] font-mono font-bold text-primary-blue mt-1 inline-block uppercase tracking-wider">{item.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-bold text-slate-700">{item.stock} <span className="text-muted-foreground font-medium">{item.unit}</span></div>
                    <div className="w-20 h-1 bg-surface-200 rounded-full mt-2 overflow-hidden">
                       <div 
                        className={`h-full rounded-full ${item.stock === 0 ? 'bg-slate-300' : item.stock < item.min ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${Math.min((item.stock / (item.min * 2)) * 100, 100)}%` }}
                       />
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold uppercase tracking-tight">
                      <Map size={12} className="text-muted-foreground" /> {item.location}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-mono font-bold text-slate-600">${item.value.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`status-badge ${
                      item.status === 'Healthy' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      item.status === 'Low Stock' || item.status === 'Critical' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                      'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button title="Stock In" className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"><ArrowDownCircle size={18}/></button>
                      <button title="Stock Out" className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"><ArrowUpCircle size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="px-8 py-5 bg-surface-100/30 border-t border-surface-200 flex justify-between items-center">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Inventory Logs</span>
            <button className="text-[10px] font-bold text-primary-blue flex items-center gap-1 hover:underline uppercase tracking-widest">
              View History <History size={12} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InventoryPage;
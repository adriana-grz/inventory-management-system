"use client";
import React, { useState } from 'react';
import Header from '@/components/ui/Header'; 
import { 
  Search, Filter, Plus, Globe, Mail, 
  Star, Clock, ShieldCheck,
  MoreHorizontal, PenLine, Building2,
  AlertCircle
} from 'lucide-react';

const SuppliersPage = () => {
  const [suppliers] = useState([
    { id: "SUP-001", name: "Global Tech Supplies", category: "IT Hardware", contactPerson: "Mark Vergel", rating: 4.8, leadTime: "3-5 Days", terms: "Net 30", status: "Active" },
    { id: "SUP-002", name: "Office Depot Co.", category: "Stationery", contactPerson: "Liza Sober", rating: 4.2, leadTime: "1-2 Days", terms: "COD", status: "Active" },
    { id: "SUP-003", name: "Modern Furniture Ltd", category: "Furniture", contactPerson: "James Reid", rating: 3.5, leadTime: "14 Days", terms: "Net 60", status: "Under Review" },
    { id: "SUP-004", name: "FastLink Logistics", category: "Logistics", contactPerson: "Anne Curte", rating: 5.0, leadTime: "Same Day", terms: "Net 15", status: "Preferred" },
  ]);

  return (
    <main className="flex-1 p-8 space-y-8 overflow-y-auto bg-[#F8FAFC] min-h-screen font-inter">
      


      {/* 2. THE DESIGN YOU WANT (Suppliers Title, Description + Buttons) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Suppliers
          </h2>
          <p className="text-[15px] text-slate-500 font-medium tracking-tight">
            Vendor relationship management and performance tracking
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
            <Globe size={16} className="text-slate-400" /> 
            <span>Vendor Portal</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#006EC4] text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-md active:scale-95">
            <Plus size={18} strokeWidth={2.5} />
            <span>Add Supplier</span>
          </button>
        </div>
      </div>

      {/* --- VENDOR METRICS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Vendors", value: "42", icon: <Building2 size={20}/>, color: "blue" },
          { label: "Avg. Rating", value: "4.6/5.0", icon: <Star size={20}/>, color: "amber" },
          { label: "Contracted", value: "28", icon: <ShieldCheck size={20}/>, color: "emerald" },
          { label: "Expiring Soon", value: "04", icon: <AlertCircle size={20}/>, color: "rose" }
        ].map((metric, i) => (
          <div key={i} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className={`w-10 h-10 bg-${metric.color}-50 rounded-lg flex items-center justify-center text-${metric.color}-600`}>
                {metric.icon}
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{metric.label}</p>
              <p className="text-lg font-bold text-slate-900">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* --- TABLE SECTION --- */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative group w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#006EC4] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by Vendor Name, Category, or Contact..." 
              className="w-full pl-12 pr-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-[#006EC4]/5 transition-all font-inter" 
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
            <Filter size={16} /> Filter Category
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC]/50 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] border-b border-slate-200">
                <th className="px-8 py-5">Vendor & Contact</th>
                <th className="px-6 py-5">Category</th>
                <th className="px-6 py-5">Performance</th>
                <th className="px-6 py-5 text-center">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {suppliers.map((sup) => (
                <tr key={sup.id} className="group hover:bg-[#F8FAFC]/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-200 text-[#006EC4] group-hover:bg-white transition-all shadow-sm">
                        <Building2 size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-800 block leading-tight">{sup.name}</span>
                        <span className="text-[10px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                          <User size={10} className="text-slate-300" /> {sup.contactPerson}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                      {sup.category}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-slate-700">{sup.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                        sup.status === 'Preferred' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        sup.status === 'Active' ? 'bg-blue-50 text-[#006EC4] border-blue-100' : 
                        'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                        {sup.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button className="p-2 text-slate-400 hover:text-[#006EC4] rounded-lg"><Mail size={18}/></button>
                        <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg"><PenLine size={18}/></button>
                        <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg"><MoreHorizontal size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

const User = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

export default SuppliersPage;
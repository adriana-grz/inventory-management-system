"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, FileCheck, Truck, 
  Calendar, Hash, MoreHorizontal, 
  CheckCircle2, AlertCircle, PackageCheck,
  Download, ExternalLink, ArrowRight, Clipboard
} from 'lucide-react';

const GRNReportsPage = () => {
  const [reports] = useState([
    { 
      id: "GRN-2026-8821", 
      supplier: "Global Tech Supplies", 
      invoice: "INV-55012", 
      itemsReceived: 12, 
      totalQty: 150, 
      rejectedQty: 2, 
      date: "2026-03-24", 
      status: "Verified",
      receivedBy: "Neil Joseph"
    },
    { 
      id: "GRN-2026-8819", 
      supplier: "Office Depot Co.", 
      invoice: "INV-99281", 
      itemsReceived: 5, 
      totalQty: 50, 
      rejectedQty: 0, 
      date: "2026-03-23", 
      status: "Verified",
      receivedBy: "Adriana"
    },
    { 
      id: "GRN-2026-8815", 
      supplier: "FastLink Logistics", 
      invoice: "INV-77123", 
      itemsReceived: 20, 
      totalQty: 200, 
      rejectedQty: 15, 
      date: "2026-03-21", 
      status: "Flagged",
      receivedBy: "Tech Ops"
    },
    { 
      id: "GRN-2026-8810", 
      supplier: "Modern Furniture Ltd", 
      invoice: "INV-11029", 
      itemsReceived: 3, 
      totalQty: 3, 
      rejectedQty: 0, 
      date: "2026-03-20", 
      status: "Pending",
      receivedBy: "Admin"
    },
  ]);

  return (
    <main className="flex-1 p-8 space-y-8 overflow-y-auto bg-surface-100 min-h-screen">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            GRN Reports
          </h1>
          <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
            Goods Received Notes: Validating supplier deliveries against purchase orders
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
            <Clipboard size={16} className="text-muted-foreground" /> 
            <span>Reconcile POs</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(0,110,196,0.2)] active:scale-95">
            <PackageCheck size={18} strokeWidth={2.5} />
            <span>New GRN Entry</span>
          </button>
        </div>
      </div>

      {/* --- RECEPTION ANALYTICS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-primary-blue">
             <Truck size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Deliveries Today</p>
            <p className="text-lg font-bold text-slate-900">08</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
             <FileCheck size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Verified (MTD)</p>
            <p className="text-lg font-bold text-slate-900">142</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
             <AlertCircle size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Returns/Damaged</p>
            <p className="text-lg font-bold text-slate-900">1.2%</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600">
             <Download size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Pending Sync</p>
            <p className="text-lg font-bold text-slate-900">02</p>
          </div>
        </div>
      </div>

      {/* --- GRN DATA TABLE --- */}
      <div className="table-container">
        <div className="p-6 bg-white border-b border-surface-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative group w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search GRN ID, Supplier, or Invoice..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-inter" 
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 bg-white border border-surface-200 rounded-xl hover:bg-surface-100 transition-all">
            <Filter size={16} /> Filter by Date
          </button>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
              <th className="px-8 py-5">GRN Details</th>
              <th className="px-6 py-5">Supplier & Invoice</th>
              <th className="px-6 py-5">Quantity Received</th>
              <th className="px-6 py-5">QC Status (Rejected)</th>
              <th className="px-6 py-5">Verifier</th>
              <th className="px-6 py-5 text-center">Status</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200 bg-white font-inter">
            {reports.map((grn) => (
              <tr key={grn.id} className="group hover:bg-surface-100/30 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono font-bold text-primary-blue uppercase tracking-wider">{grn.id}</span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1 font-bold uppercase">
                      <Calendar size={10} /> {grn.date}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800 block leading-tight">{grn.supplier}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase mt-1 flex items-center gap-1">
                       <Hash size={10}/> {grn.invoice}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-700">{grn.totalQty} Units</span>
                    <span className="text-[10px] text-muted-foreground font-medium">{grn.itemsReceived} Unique Line Items</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-black ${grn.rejectedQty > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                      {grn.rejectedQty} Rejected
                    </span>
                    {grn.rejectedQty > 0 && <AlertCircle size={14} className="text-rose-500" />}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-50 rounded-full border border-blue-100 flex items-center justify-center text-[10px] font-bold text-primary-blue">
                      {grn.receivedBy.charAt(0)}
                    </div>
                    <span className="text-xs font-semibold text-slate-600">{grn.receivedBy}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-center">
                    <span className={`status-badge ${
                      grn.status === 'Verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      grn.status === 'Flagged' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                      'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {grn.status}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                   <div className="flex justify-end gap-2">
                      <button title="Download PDF" className="p-2 text-slate-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-all border border-transparent hover:border-blue-100"><Download size={18}/></button>
                      <button title="Full Report" className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"><ExternalLink size={18}/></button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default GRNReportsPage;
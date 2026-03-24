"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, Download, ArrowUpRight, ArrowDownLeft, 
  Calendar, FileText, RefreshCcw, MoreHorizontal, ExternalLink
} from 'lucide-react';

const StockMovementPage = () => {
  const [logs] = useState([
    { 
      id: "MOV-9921", 
      type: 'IN', 
      item: 'A4 Printing Paper (80gsm)', 
      qty: '+50', 
      prevBalance: 95, 
      newBalance: 145, 
      reference: 'GRN-8821', 
      user: 'Neil Joseph', 
      date: '2026-03-24 14:20', 
      reason: 'Supplier Delivery' 
    },
    { 
      id: "MOV-9918", 
      type: 'OUT', 
      item: 'Logitech K120 Keyboard', 
      qty: '-2', 
      prevBalance: 10, 
      newBalance: 8, 
      reference: 'REQ-4412', 
      user: 'Adriana', 
      date: '2026-03-24 11:05', 
      reason: 'Departmental Issue' 
    },
    { 
      id: "MOV-9915", 
      type: 'ADJ', 
      item: 'Black Toner (HP 85A)', 
      qty: '-1', 
      prevBalance: 3, 
      newBalance: 2, 
      reference: 'AUDIT-01', 
      user: 'Admin', 
      date: '2026-03-23 16:45', 
      reason: 'Stock Discrepancy (Damaged)' 
    },
  ]);

  return (
    <div className="flex min-h-screen bg-surface-100">
      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Stock Movement
          </h1>
            <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
              A permanent ledger of all inventory inflows, outflows, and adjustments
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
              <Download size={16} className="text-muted-foreground" /> 
              <span>Export CSV</span>
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
              <Calendar size={16} className="text-muted-foreground" /> 
              <span>Date Range</span>
            </button>
          </div>
        </div>

        {/* --- AUDIT SUMMARY CARDS (Now with smaller, consistent text) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
              <ArrowDownLeft size={20} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Total Inflow</p>
              <p className="text-lg font-bold text-slate-900">842 Units <span className="text-[10px] font-medium text-emerald-500 font-inter">+12%</span></p>
            </div>
          </div>
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center">
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Total Outflow</p>
              <p className="text-lg font-bold text-slate-900">312 Units <span className="text-[10px] font-medium text-rose-500 font-inter">-5%</span></p>
            </div>
          </div>
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
              <RefreshCcw size={20} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Adjustments</p>
              <p className="text-lg font-bold text-slate-900">18 Logs</p>
            </div>
          </div>
        </div>

        {/* --- MOVEMENT LOG TABLE --- */}
        <div className="table-container">
          <div className="p-6 bg-white border-b border-surface-200 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative group w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search Reference, Item, or Authorized by..." 
                className="w-full pl-12 pr-4 py-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-inter" 
              />
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 bg-white border border-surface-200 rounded-xl text-xs font-bold text-slate-600 outline-none hover:bg-surface-100 cursor-pointer transition-all">
                <option>All Types</option>
                <option>Stock In</option>
                <option>Stock Out</option>
                <option>Adjustments</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 bg-white border border-surface-200 rounded-xl hover:bg-surface-100 transition-all">
                <Filter size={16} /> Filters
              </button>
            </div>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
                <th className="px-8 py-5">Timestamp & ID</th>
                <th className="px-6 py-5">Action Type</th>
                <th className="px-6 py-5">Item Details</th>
                <th className="px-6 py-5">Quantity Change</th>
                <th className="px-6 py-5 text-center">New Balance</th>
                <th className="px-6 py-5">Ref. / Reason</th>
                <th className="px-8 py-5 text-right">Authorized</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white font-inter">
              {logs.map((log) => (
                <tr key={log.id} className="group hover:bg-surface-100/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 leading-none">{log.date}</span>
                      <span className="text-[10px] font-mono font-bold text-primary-blue uppercase tracking-tight mt-1">{log.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg border ${
                        log.type === 'IN' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        log.type === 'OUT' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                        'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {log.type === 'IN' ? <ArrowDownLeft size={14} /> : log.type === 'OUT' ? <ArrowUpRight size={14} /> : <RefreshCcw size={14} />}
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-widest text-slate-600">{log.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-sm text-slate-700">{log.item}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-black ${
                        log.type === 'IN' ? 'text-emerald-600' :
                        log.type === 'OUT' ? 'text-rose-600' : 'text-amber-600'
                      }`}>
                        {log.qty}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-medium">from {log.prevBalance}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="inline-flex items-center justify-center px-3 py-1 bg-surface-100 border border-surface-200 rounded-full text-xs font-bold text-slate-800">
                      {log.newBalance}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <FileText size={12} className="text-muted-foreground" /> {log.reference}
                      </div>
                      <span className="text-[10px] text-muted-foreground italic mt-0.5">{log.reason}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-bold text-slate-800">{log.user}</span>
                      <button className="text-[10px] font-bold text-primary-blue flex items-center gap-0.5 hover:underline uppercase tracking-tight mt-1">
                        View Receipt <ExternalLink size={10} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default StockMovementPage;
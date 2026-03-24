"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, Plus, MoreHorizontal, 
  Download, Monitor, Smartphone, Cpu, 
  User, ShieldCheck, Calendar, Hash,
  AlertCircle, PenLine, ExternalLink,
  DollarSign, Wrench, Box // <--- Added Box here
} from 'lucide-react';

const FixedAssetsPage = () => {
  const [assets] = useState([
    { id: "AST-2026-001", tag: "C-00124", name: 'MacBook Pro M3 14"', category: 'IT Hardware', serial: 'C02FX5J0MD6M', user: 'Adriana', status: 'Assigned', purchaseDate: '2026-01-15', warranty: '2029-01-15', value: 1999.00 },
    { id: "AST-2026-012", tag: "C-00125", name: 'Dell UltraSharp 27" 4K', category: 'Peripherals', serial: 'CN-0GH567-744', user: 'Neil Joseph', status: 'Assigned', purchaseDate: '2026-02-10', warranty: '2028-02-10', value: 599.00 },
    { id: "AST-2025-088", tag: "F-00921", name: 'Ergonomic Office Chair', category: 'Furniture', serial: 'N/A', user: 'Unassigned', status: 'In Storage', purchaseDate: '2025-11-05', warranty: '2027-11-05', value: 350.00 },
    { id: "AST-2026-045", tag: "M-00042", name: 'iPhone 15 Pro - 256GB', category: 'Mobile', serial: 'IMEI-882910', user: 'Tech Ops', status: 'Maintenance', purchaseDate: '2026-03-01', warranty: '2027-03-01', value: 1099.00 },
    { id: "AST-2026-099", tag: "N-00512", name: 'Cisco C9200L Switch', category: 'Networking', serial: 'FOC2410L0RT', user: 'Server Room', status: 'Assigned', purchaseDate: '2026-01-20', warranty: '2031-01-20', value: 3200.00 },
  ]);

  return (
    <div className="flex min-h-screen bg-surface-100">

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Fixed Assets
          </h1>
            <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
              Lifecycle management for high-value company property
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
              <Download size={16} className="text-muted-foreground" /> 
              <span>Audit History</span>
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(0,110,196,0.2)] active:scale-95">
              <Plus size={18} strokeWidth={2.5} />
              <span>Register Asset</span>
            </button>
          </div>
        </div>

        {/* --- STATS SUMMARY --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-primary-blue">
               <Cpu size={20} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Total Assets</p>
              <p className="text-lg font-bold text-slate-900">412</p>
            </div>
          </div>
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
               <DollarSign size={20} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Net Value</p>
              <p className="text-lg font-bold text-slate-900">$142.5k</p>
            </div>
          </div>
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-accent-purple">
               <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Warranty Active</p>
              <p className="text-lg font-bold text-slate-900">388</p>
            </div>
          </div>
          <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
               <Wrench size={20} />
            </div>
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Maintenance</p>
              <p className="text-lg font-bold text-slate-900">14</p>
            </div>
          </div>
        </div>

        {/* --- MAIN ASSET LEDGER --- */}
        <div className="table-container">
          <div className="p-6 bg-white border-b border-surface-200 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative group w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search Asset Tag, Serial, or Custodian..." 
                className="w-full pl-12 pr-4 py-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-primary-blue/5 focus:border-primary-blue transition-all" 
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-600 bg-white border border-surface-200 rounded-xl hover:bg-surface-100 active:scale-95 transition-all">
              <Filter size={16} /> Advanced Filter
            </button>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
                <th className="px-8 py-5">Asset Detail</th>
                <th className="px-6 py-5">Asset Tag / SN</th>
                <th className="px-6 py-5">Custodian</th>
                <th className="px-6 py-5">Value</th>
                <th className="px-6 py-5">Warranty</th>
                <th className="px-6 py-5 text-center">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 bg-white font-inter">
              {assets.map((asset) => (
                <tr key={asset.id} className="group hover:bg-surface-100/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-surface-100 rounded-xl flex items-center justify-center border border-surface-200 text-muted-foreground group-hover:text-primary-blue transition-colors shadow-sm">
                        {asset.category === 'IT Hardware' ? <Monitor size={18} /> : asset.category === 'Mobile' ? <Smartphone size={18} /> : <Box size={18} />}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-800 block leading-tight">{asset.name}</span>
                        <span className="text-[10px] font-mono font-bold text-primary-blue mt-1 inline-block uppercase tracking-wider">{asset.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-mono font-bold text-slate-600">{asset.tag}</span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1 mt-1">
                        <Hash size={10} /> SN: {asset.serial.slice(0, 8)}...
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-surface-200 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">
                        {asset.user.charAt(0)}
                      </div>
                      <span className="text-xs font-semibold text-slate-700">{asset.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-mono font-bold text-slate-600">
                    ${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold uppercase tracking-tight">
                      <Calendar size={12} className="text-muted-foreground" /> {asset.warranty}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                      <span className={`status-badge ${
                        asset.status === 'Assigned' ? 'bg-blue-50 text-primary-blue border-blue-100' :
                        asset.status === 'In Storage' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {asset.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button title="Edit Asset" className="p-2 text-slate-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-colors"><PenLine size={18}/></button>
                      <button title="View File" className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"><ExternalLink size={18}/></button>
                      <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors"><MoreHorizontal size={18}/></button>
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

export default FixedAssetsPage;
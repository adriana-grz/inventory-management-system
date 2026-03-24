"use client";
import React from 'react';
import { 
  Box, HardDrive, UserCheck, Truck, 
  Plus, FileText, ArrowRight, MoreHorizontal,
  AlertTriangle, MapPin, CheckCircle2, TrendingUp
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';

const DashboardPage = () => {
  return (
    <div className="p-8 space-y-8 bg-[#F8FAFC] min-h-screen font-inter">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Dashboard
          </h1>
          <p className="text-[15px] text-slate-500 font-medium tracking-tight">
            Real-time overview of inventory, locations, and supply chain
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all active:scale-95">
            <FileText size={16} className="text-slate-400" /> 
            <span>Export PDF</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#006EC4] text-white rounded-xl text-sm font-bold hover:bg-[#005bb0] transition-all shadow-[0_4px_12px_rgba(0,110,196,0.25)] active:scale-95">
            <Plus size={18} strokeWidth={2.5} />
            <span>New Transaction</span>
          </button>
        </div>
      </div>

      {/* --- STATS: SYNCED WITH OTHER TABS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Inventory" 
          items={[{ icon: Box, value: '1,420', label: 'Units Stocked', color: 'bg-blue-50 text-[#006EC4]' }]} 
        />
        <StatCard 
          title="Active Locations" 
          items={[{ icon: MapPin, value: '08', label: 'Operational Sites', color: 'bg-indigo-50 text-indigo-600' }]} 
        />
        <StatCard 
          title="Pending GRNs" 
          items={[{ icon: UserCheck, value: '12', label: 'To Be Verified', color: 'bg-amber-50 text-amber-600' }]} 
        />
        <StatCard 
          title="Top Suppliers" 
          items={[{ icon: Truck, value: '31', label: 'Active Vendors', color: 'bg-emerald-50 text-emerald-600' }]} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- DYNAMIC ACTION TABLE --- */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/60 rounded-[32px] overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recent GRN Submissions</h3>
                <p className="text-xs text-slate-500 font-medium">Validation required for incoming stock</p>
              </div>
              <button className="text-[#006EC4] text-sm font-bold flex items-center gap-1 hover:underline">
                View Reports <ArrowRight size={14} />
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-widest text-slate-400 font-bold border-b border-slate-50">
                    <th className="px-8 py-4">Reference</th>
                    <th className="px-8 py-4">Supplier</th>
                    <th className="px-8 py-4">Items</th>
                    <th className="px-8 py-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { ref: 'GRN-2026-8821', supplier: 'Global Tech', items: '12 Units', status: 'Pending' },
                    { ref: 'GRN-2026-8819', supplier: 'Office Depot', items: '05 Units', status: 'Verified' },
                    { ref: 'GRN-2026-8815', supplier: 'FastLink', items: '20 Units', status: 'Flagged' }
                  ].map((row, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 text-xs font-mono font-bold text-blue-600">{row.ref}</td>
                      <td className="px-8 py-5 text-sm text-slate-700 font-bold">{row.supplier}</td>
                      <td className="px-8 py-5 text-sm text-slate-500 font-medium">{row.items}</td>
                      <td className="px-8 py-5">
                        <div className="flex justify-center">
                          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                            row.status === 'Verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                            row.status === 'Flagged' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                          }`}>
                            {row.status}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CAPACITY ALERTS (New Feature) */}
          <div className="bg-rose-50 border border-rose-100 rounded-[24px] p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-200">
                <AlertTriangle size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-rose-900 tracking-tight">Location Capacity Alert</p>
                <p className="text-xs text-rose-700 font-medium tracking-tight">Server Room B has reached 92% capacity. Consider moving stock to Main Warehouse.</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-white text-rose-600 text-xs font-black uppercase rounded-lg border border-rose-200 hover:bg-rose-100 transition-all">
              Manage Space
            </button>
          </div>
        </div>

        {/* --- RIGHT SIDEBAR: VALUATION & PERFORMANCE --- */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-xl shadow-slate-200 relative overflow-hidden">
             {/* Decorative Background Icon */}
            <TrendingUp className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5" />
            
            <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Inventory Asset Value</h4>
            <p className="text-4xl font-extrabold tracking-tight">$284,900.00</p>
            <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
              <span className="text-sm text-slate-400 font-medium">Stock Turnover Rate</span>
              <span className="text-emerald-400 font-bold">12.4x</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
               <CheckCircle2 size={18} className="text-emerald-500" />
               Vendor Health Index
             </h3>
             <div className="space-y-5">
                {[
                  { name: 'Global Tech Supplies', score: 98 },
                  { name: 'FastLink Logistics', score: 85 },
                  { name: 'Modern Furniture Ltd', score: 42 }
                ].map((vendor) => (
                  <div key={vendor.name} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-700">{vendor.name}</span>
                      <span className={vendor.score < 50 ? 'text-rose-500' : 'text-slate-500'}>{vendor.score}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${vendor.score < 50 ? 'bg-rose-500' : 'bg-primary-blue'}`}
                        style={{ width: `${vendor.score}%` }} 
                      />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
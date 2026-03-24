"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, Plus, MapPin, Building2, 
  Warehouse, Layers, Package, Users, 
  MoreHorizontal, ChevronRight, Info,
  Navigation, Box, Thermometer, ShieldCheck, AlertTriangle
} from 'lucide-react';

const LocationsPage = () => {
  const [locations] = useState([
    { 
      id: "LOC-PH-001", 
      name: "Main IT Storage", 
      type: "Warehouse", 
      manager: "Neil Joseph",
      address: "Ground Floor, Tech Block",
      totalAssets: 142,
      capacity: 200, // Max items this room should hold
      tags: ["Air Conditioned", "Secured"],
      status: "Operational"
    },
    { 
      id: "LOC-PH-002", 
      name: "Departmental Shelf - HR", 
      type: "Internal Storage", 
      manager: "Adriana",
      address: "4th Floor, Admin Wing",
      totalAssets: 15,
      capacity: 20,
      tags: ["General"],
      status: "Operational"
    },
    { 
      id: "LOC-PH-003", 
      name: "Server Room B", 
      type: "Technical Room", 
      manager: "Tech Ops",
      address: "Basement 1, Secure Zone",
      totalAssets: 48,
      capacity: 50,
      tags: ["Critical", "Cold Storage"],
      status: "Near Capacity"
    },
    { 
      id: "LOC-PH-004", 
      name: "Temporary Holding", 
      type: "Loading Bay", 
      manager: "Admin Staff",
      address: "External Gate 2",
      totalAssets: 5,
      capacity: 100,
      tags: ["High Traffic"],
      status: "Maintenance"
    },
  ]);

  return (
    <main className="flex-1 p-8 space-y-8 overflow-y-auto bg-surface-100 min-h-screen font-inter">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Locations & Zones
          </h1>
          <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
            Map and monitor physical storage hierarchy and site capacity
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
            <Layers size={16} className="text-muted-foreground" /> 
            <span>Manage Bins</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(0,110,196,0.2)] active:scale-95">
            <Plus size={18} strokeWidth={2.5} />
            <span>Add New Site</span>
          </button>
        </div>
      </div>

      {/* --- SITE ANALYTICS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-primary-blue">
             <Warehouse size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Global Sites</p>
            <p className="text-lg font-bold text-slate-900">08</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
             <Box size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Active Storage</p>
            <p className="text-lg font-bold text-slate-900">210 Bins</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
             <Thermometer size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Climate Controlled</p>
            <p className="text-lg font-bold text-slate-900">03 Zones</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
             <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Capacity Alerts</p>
            <p className="text-lg font-bold text-slate-900">02 Sites</p>
          </div>
        </div>
      </div>

      {/* --- LOCATIONS TABLE --- */}
      <div className="table-container">
        <div className="p-6 bg-white border-b border-surface-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative group w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by Site, Manager, or Tag..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-inter" 
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 bg-white border border-surface-200 rounded-xl hover:bg-surface-100 transition-all shadow-sm">
            <Filter size={16} /> Filter by Type
          </button>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
              <th className="px-8 py-5">Site / Hierarchy</th>
              <th className="px-6 py-5">Environment Tags</th>
              <th className="px-6 py-5">Personnel</th>
              <th className="px-6 py-5">Asset Load</th>
              <th className="px-6 py-5">Capacity Index</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200 bg-white">
            {locations.map((loc) => {
              const usagePercent = Math.round((loc.totalAssets / loc.capacity) * 100);
              return (
                <tr key={loc.id} className="group hover:bg-surface-100/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-surface-100 rounded-xl flex items-center justify-center border border-surface-200 text-slate-500 group-hover:text-primary-blue transition-colors shadow-sm">
                        {loc.type === "Warehouse" ? <Warehouse size={18} /> : <Building2 size={18} />}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-800 block leading-tight">{loc.name}</span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1 font-bold">
                           <MapPin size={10}/> {loc.address}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-1">
                      {loc.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-slate-100 text-[9px] font-black text-slate-500 uppercase rounded border border-slate-200 tracking-tighter">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[10px] text-primary-blue font-black shadow-sm">
                        {loc.manager.charAt(0)}
                      </div>
                      {loc.manager}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-800">{loc.totalAssets} Items</span>
                      <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">of {loc.capacity} limit</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1.5 w-32">
                      <div className="flex justify-between text-[9px] font-black uppercase">
                        <span className="text-muted-foreground">Utilization</span>
                        <span className={usagePercent > 90 ? 'text-rose-600' : 'text-slate-600'}>{usagePercent}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            usagePercent > 90 ? 'bg-rose-500' : 
                            usagePercent > 70 ? 'bg-amber-500' : 'bg-primary-blue'
                          }`}
                          style={{ width: `${usagePercent}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button title="View Sub-locations" className="p-2 text-slate-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-all border border-transparent hover:border-blue-100">
                        <Layers size={18} />
                      </button>
                      <button title="Full Audit" className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                        <Info size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default LocationsPage;
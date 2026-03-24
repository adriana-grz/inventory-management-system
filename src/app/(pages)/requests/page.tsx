"use client";
import React, { useState } from 'react';
import { 
  Search, Filter, Plus, MoreHorizontal, 
  UserCheck, Clock, CheckCircle2, XCircle,
  FileText, ClipboardList, AlertTriangle, 
  ArrowRight, User, Building2, Calendar
} from 'lucide-react';

const RequestsPage = () => {
  // Real-world data: includes requester info, urgency, and specific items
  const [requests] = useState([
    { 
      id: "REQ-2026-4412", 
      requester: "Adriana", 
      dept: "IT Operations", 
      item: "Logitech MX Master 3S", 
      qty: 2, 
      date: "2026-03-24", 
      priority: "High", 
      status: "Pending",
      reason: "New Intern Onboarding"
    },
    { 
      id: "REQ-2026-4410", 
      requester: "Ma’am Hazel", 
      dept: "Management", 
      item: "Dell UltraSharp 27\"", 
      qty: 1, 
      date: "2026-03-23", 
      priority: "Normal", 
      status: "Approved",
      reason: "Replacement for faulty unit"
    },
    { 
      id: "REQ-2026-4408", 
      requester: "John Doe", 
      dept: "Marketing", 
      item: "A4 Paper (80gsm)", 
      qty: 10, 
      date: "2026-03-22", 
      priority: "Low", 
      status: "Fulfilled",
      reason: "Monthly supply restock"
    },
    { 
      id: "REQ-2026-4405", 
      requester: "Sarah Smith", 
      dept: "HR", 
      item: "Ergonomic Office Chair", 
      qty: 1, 
      date: "2026-03-21", 
      priority: "High", 
      status: "Rejected",
      reason: "Budget exceeded for Q1"
    },
  ]);

  return (
    <main className="flex-1 p-8 space-y-8 overflow-y-auto bg-surface-100 min-h-screen">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            Requests
          </h1>
          <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
            Review and process internal asset and inventory requests
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-surface-200 transition-all active:scale-95 shadow-sm">
            <ClipboardList size={16} className="text-muted-foreground" /> 
            <span>Request Log</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(0,110,196,0.2)] active:scale-95">
            <Plus size={18} strokeWidth={2.5} />
            <span>Create New Request</span>
          </button>
        </div>
      </div>

      {/* --- APPROVAL PIPELINE STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
             <Clock size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Awaiting Approval</p>
            <p className="text-lg font-bold text-slate-900">18</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-primary-blue">
             <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Approved Today</p>
            <p className="text-lg font-bold text-slate-900">12</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
             <ArrowRight size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Ready to Issue</p>
            <p className="text-lg font-bold text-slate-900">07</p>
          </div>
        </div>
        <div className="p-4 bg-white border border-surface-200 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
             <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Urgent/Overdue</p>
            <p className="text-lg font-bold text-slate-900">03</p>
          </div>
        </div>
      </div>

      {/* --- MAIN REQUESTS TABLE --- */}
      <div className="table-container">
        <div className="p-6 bg-white border-b border-surface-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative group w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary-blue transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search Request ID, Requester, or Item..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-100 border border-surface-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-primary-blue/5 focus:border-primary-blue transition-all" 
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-3 bg-white border border-surface-200 rounded-xl text-xs font-bold text-slate-600 outline-none hover:bg-surface-100 cursor-pointer">
              <option>All Statuses</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Fulfilled</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 bg-white border border-surface-200 rounded-xl hover:bg-surface-100 transition-all">
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-100/50 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] border-b border-surface-200">
              <th className="px-8 py-5">Request ID & Date</th>
              <th className="px-6 py-5">Requester / Dept</th>
              <th className="px-6 py-5">Item Requested</th>
              <th className="px-6 py-5 text-center">Urgency</th>
              <th className="px-6 py-5">Workflow Status</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200 bg-white font-inter">
            {requests.map((req) => (
              <tr key={req.id} className="group hover:bg-surface-100/30 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono font-bold text-primary-blue uppercase tracking-wider">{req.id}</span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1 font-bold">
                      <Calendar size={10} /> {req.date}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-surface-100 rounded-full flex items-center justify-center text-[11px] font-bold text-primary-blue border border-surface-200 shadow-sm">
                      {req.requester.charAt(0)}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block leading-tight">{req.requester}</span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1 mt-0.5">
                        <Building2 size={10} /> {req.dept}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-700">{req.item}</span>
                    <span className="text-[10px] font-medium text-muted-foreground italic">Qty: {req.qty} • {req.reason}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${
                    req.priority === 'High' ? 'text-rose-600 bg-rose-50' : 
                    req.priority === 'Normal' ? 'text-blue-600 bg-blue-50' : 'text-slate-400 bg-slate-50'
                  }`}>
                    {req.priority}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className={`status-badge ${
                    req.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                    req.status === 'Approved' ? 'bg-blue-50 text-primary-blue border-blue-100' : 
                    req.status === 'Fulfilled' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                    'bg-rose-50 text-rose-600 border-rose-100'
                  }`}>
                    {req.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    {req.status === 'Pending' && (
                      <>
                        <button title="Approve" className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-emerald-100"><CheckCircle2 size={18}/></button>
                        <button title="Reject" className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-rose-100"><XCircle size={18}/></button>
                      </>
                    )}
                    <button className="p-2 text-slate-400 hover:text-slate-900 bg-white border border-surface-200 rounded-lg transition-colors shadow-sm"><MoreHorizontal size={18}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-6 bg-surface-100/50 border-t border-surface-200 flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
           <span>Showing 4 of 128 requisitions</span>
           <div className="flex gap-4">
              <button className="hover:text-primary-blue">Previous</button>
              <button className="hover:text-primary-blue">Next</button>
           </div>
        </div>
      </div>
    </main>
  );
};

export default RequestsPage;
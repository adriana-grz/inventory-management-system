"use client";
import React, { ReactNode } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

interface HeaderProps {
  title: string;
  description?: string;
  children?: ReactNode; // This will hold your page-specific buttons (Add Supplier, etc.)
}

const Header = ({ title, description, children }: HeaderProps) => {
  return (
    <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
      {/* --- DYNAMIC LEFT SIDE --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full lg:w-auto">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-none font-poppins">
            {title}
          </h1>
          {description && (
            <p className="text-[15px] text-muted-foreground font-medium tracking-tight">
              {description}
            </p>
          )}
        </div>

        {/* This renders any buttons you pass from the page */}
        <div className="flex items-center gap-3">
          {children}
        </div>
      </div>
      
      {/* --- PERSISTENT RIGHT SIDE --- */}
      <div className="flex items-center gap-4 w-full lg:w-auto justify-end">
        {/* Search Bar */}
        <div className="relative hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input 
            type="text" 
            placeholder="Search" 
            className="pl-10 pr-4 py-2 bg-white border border-surface-200/60 rounded-xl text-sm focus:outline-none w-64 text-foreground shadow-sm focus:border-primary-blue/30 transition-all"
          />
        </div>
        
        {/* Notification & Profile */}
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-white border border-surface-200/50 rounded-xl text-muted-foreground hover:text-primary-blue shadow-sm transition-colors">
            <Bell size={20} />
          </button>

          <div className="flex items-center gap-3 bg-white border border-surface-200/50 p-1.5 pr-4 rounded-xl shadow-sm cursor-pointer hover:bg-surface-100 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-surface-200 overflow-hidden relative border border-surface-200/30">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mathias" 
                alt="User" 
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-foreground flex items-center gap-1">
                Adriana G. <ChevronDown size={14} className="text-muted-foreground" />
              </span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Store Manager</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
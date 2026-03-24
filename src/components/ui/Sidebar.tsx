"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Box, 
  HardDrive, 
  ArrowLeftRight, 
  FileCheck, 
  UserCheck, 
  MapPin, 
  Truck,
  Sun, 
  Moon,
  ChevronLeft, 
  Menu 
} from 'lucide-react';
import Logo from '@/components/ui/Logo';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Inventory', icon: Box, href: '/inventory' },
  { name: 'Fixed Assets', icon: HardDrive, href: '/assets' },
  { name: 'Stock Movement', icon: ArrowLeftRight, href: '/movement' },
  { name: 'Requests', icon: UserCheck, href: '/requests' },
  { name: 'GRN Reports', icon: FileCheck, href: '/grn-report' },
  { name: 'Suppliers', icon: Truck, href: '/suppliers' },
  { name: 'Locations', icon: MapPin, href: '/locations' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved === 'true') {
      setIsCollapsed(true);
    }
    setHasMounted(true);
  }, []);

  const handleToggle = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem('sidebar-collapsed', String(newState));
  };

  if (!hasMounted) {
    return <aside className="w-72 m-4 h-[calc(100vh-2rem)] bg-white/80 rounded-[24px] border border-slate-200/60" />;
  }

  return (
    <aside 
      className={`relative h-[calc(100vh-2rem)] bg-white/80 backdrop-blur-md border border-slate-200/60 flex flex-col p-4 rounded-[24px] m-4 shadow-sm font-sans transition-all duration-300 ease-in-out z-40 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Toggle Button */}
      <button 
        onClick={handleToggle}
        className="absolute -right-3 top-12 bg-white border border-slate-200 rounded-full p-1.5 shadow-md hover:bg-slate-50 transition-colors z-50"
      >
        {isCollapsed ? <Menu size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Header Section */}
      <div className={`mb-10 pt-3 flex items-center transition-all duration-300 ${isCollapsed ? 'justify-center' : 'px-2'}`}>
        <Logo 
          iconSize={isCollapsed ? 28 : 32} 
          fontSize={isCollapsed ? 'hidden' : 'text-[18px] font-bold tracking-tight text-slate-800'} 
        />
      </div>

      {/* Navigation Links */}
      {/* Note: overflow-x-hidden is removed when collapsed so tooltips show */}
      <nav className={`flex-1 space-y-2 ${isCollapsed ? 'overflow-visible' : 'overflow-y-auto overflow-x-hidden'}`}>
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group relative flex items-center gap-3 rounded-xl transition-all duration-300 ease-in-out ${
                isCollapsed ? 'px-3 py-3 justify-center' : 'px-4 py-3'
              } ${
                isActive 
                  ? 'bg-[#006EC4] text-white shadow-lg shadow-[#006EC4]/20' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <item.icon 
                size={18} 
                className={`flex-shrink-0 transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                }`}
              />
              
              {!isCollapsed && (
                <span className={`text-[14px] font-medium tracking-wide whitespace-nowrap transition-opacity duration-200 ${
                  isActive ? 'text-white' : ''
                }`}>
                  {item.name}
                </span>
              )}

              {/* Tooltip - Only visible when collapsed */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-[12px] font-medium rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-[60] whitespace-nowrap shadow-xl border border-slate-700
                  before:content-[''] before:absolute before:top-1/2 before:-left-1 before:-translate-y-1/2 before:w-2 before:h-2 before:bg-slate-800 before:rotate-45">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle Area */}
      <div className={`mt-6 p-1 bg-slate-100/80 rounded-2xl flex items-center relative border border-slate-200/50 ${isCollapsed ? 'flex-col gap-2' : ''}`}>
        <button className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2 text-[#006EC4] text-[13px] font-semibold transition-all ${isCollapsed ? 'w-full' : ''}`}>
          <Sun size={15} /> 
          {!isCollapsed && <span>Light</span>}
          {!isCollapsed && <div className="absolute inset-0 bg-white rounded-xl shadow-sm -z-10" />}
        </button>
        <button className={`flex-1 flex items-center justify-center gap-2 py-2 text-slate-500 text-[13px] font-medium hover:text-slate-700 transition-colors ${isCollapsed ? 'w-full' : ''}`}>
          <Moon size={15} /> 
          {!isCollapsed && <span>Dark</span>}
        </button>
      </div>
    </aside>
  );
}
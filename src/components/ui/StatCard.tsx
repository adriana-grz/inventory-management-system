import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  items: { icon: LucideIcon; value: string; label: string; color: string }[];
}

const StatCard = ({ title, items }: StatCardProps) => (
  /* Applied your requested border, shadow, and overflow-hidden logic */
  <div className="bg-white p-7 rounded-[24px] border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden flex flex-col h-full">
    
    {/* Refined Title: Smaller text and lower opacity for a cleaner look */}
    <h3 className="text-slate-500 font-bold mb-6 text-[11px] tracking-wider uppercase">
      {title}
    </h3>
    
    <div className="grid grid-cols-2 gap-6 flex-1 items-start">
      {items.map((item, idx) => (
        <div key={idx} className="flex flex-col items-start">
          {/* Smaller, more compact icon container */}
          <div className={`p-2.5 rounded-xl mb-3 ${item.color} flex items-center justify-center opacity-90`}>
            <item.icon size={18} className="text-current" />
          </div>
          
          {/* Main Value: Scaled down from 2xl to xl */}
          <span className="text-xl font-bold text-slate-900 tracking-tight">
            {item.value}
          </span>
          
          {/* Label: Slightly smaller and more neutral weight */}
          <span className="text-[11px] text-slate-400 font-medium mt-0.5 leading-tight">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default StatCard;
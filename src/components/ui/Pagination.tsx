"use client";

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const Pagination = ({ currentPage, totalPages, totalRecords, pageSize, onPageChange, onPageSizeChange }: PaginationProps) => {
  // Sleek range generator
  const getPages = () => {
    const delta = 1; // Number of pages to show around current
    const range = [];
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage > delta + 2) range.unshift("...");
    if (currentPage < totalPages - delta - 1) range.push("...");

    range.unshift(1);
    if (totalPages > 1) range.push(totalPages);

    return range;
  };

  return (
    <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between bg-white gap-4">
      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <span>Showing</span>
        <select 
          value={pageSize} 
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="mx-1 border border-slate-200 rounded-md p-1 bg-white outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
        >
          {[10, 20, 50].map(v => <option key={v} value={v}>{v}</option>)}
        </select>
        <span className="hidden sm:inline">Records: {Math.min((currentPage - 1) * pageSize + 1, totalRecords)}-{Math.min(currentPage * pageSize, totalRecords)} of {totalRecords}</span>
      </div>
      
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="p-2 disabled:opacity-20 hover:bg-slate-100 rounded-lg transition-colors">
          <ChevronLeft size={16} />
        </button>

        {getPages().map((page, i) => (
          <button
            key={i}
            disabled={page === "..."}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-all ${
              currentPage === page ? 'bg-[#006EC4] text-white' : page === "..." ? 'cursor-default text-slate-300' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {page}
          </button>
        ))}

        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-2 disabled:opacity-20 hover:bg-slate-100 rounded-lg transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
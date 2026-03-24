"use client";

import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
}

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, itemName }: DeleteConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 text-center animate-in fade-in zoom-in duration-200">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={32} />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">Delete Item?</h2>
        <p className="text-sm text-muted-foreground mb-8">
          {/* FIXED: Using template literals to avoid quote errors */}
          Are you sure you want to delete <span className="font-bold text-foreground">{`"${itemName}"`}</span>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-5 py-3 bg-surface-100 text-sm font-bold text-accent-slate hover:bg-surface-200 rounded-xl transition-all">Cancel</button>
          <button onClick={onConfirm} className="flex-1 px-5 py-3 bg-rose-500 text-white text-sm font-bold hover:bg-rose-600 rounded-xl transition-all shadow-lg shadow-rose-200">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  rightElement?: React.ReactNode;
}

const Input = ({ label, rightElement, className, ...props }: InputProps) => {
  return (
    <div className="relative w-full px-4 py-2 border border-gray-200 rounded-xl bg-[#fcfcfc] focus-within:border-[#006EC4] focus-within:ring-1 focus-within:ring-[#0070c0] transition-all">
      <div className="flex justify-between items-start">
        <div className="flex-grow">
          <label className="block text-[10px] font-medium text-gray-500 leading-tight">
            {label}
          </label>
          <input
            {...props}
            className={`w-full text-[13px] text-gray-800 focus:outline-none bg-transparent pt-0.5 placeholder:text-gray-300 ${className}`}
          />
        </div>
        {rightElement && (
          <div className="pt-2">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;
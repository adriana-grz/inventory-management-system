import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

const Button = ({ children, isLoading, className, ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`
        bg-primary-blue hover:opacity-90 
        disabled:bg-muted-foreground/40 disabled:cursor-not-allowed
        text-white font-semibold py-2.5 px-5 rounded-xl text-[14px] 
        transition-all shadow-md shadow-primary-blue/10 
        active:scale-[0.98] flex items-center justify-center gap-2 
        ${className}
      `}
    >
      {isLoading && (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
};

export default Button;
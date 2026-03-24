import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  fontSize?: string;
  iconSize?: number;
}

const Logo = ({ className = "", fontSize = "text-[19px]", iconSize = 43 }: LogoProps) => {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <Image 
        src="/assets/companylogo.png" 
        alt="Inventory Logo" 
        width={iconSize} 
        height={iconSize} 
        priority 
        className="bg-transparent"
      />
      <span className={`${fontSize} font-bold text-[#1a1a1a] tracking-tight`}>
        Inventory
      </span>
    </Link>
  );
};

export default Logo;
import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/IMG-20261210-WA0073_1245405b.jpg';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-28 rounded-lg',
    md: 'h-11 w-40 rounded-xl',
    lg: 'h-12 sm:h-14 w-44 sm:w-52 rounded-xl',
    xl: 'h-16 sm:h-[72px] w-60 sm:w-[272px] rounded-2xl',
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center bg-white overflow-hidden border border-slate-200/90 shadow-sm shrink-0 select-none ${sizeClasses} ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="WealthOn"
        draggable={false}
        className="w-full h-full object-cover object-center scale-[1.14] pointer-events-none"
      />
    </div>
  );
}

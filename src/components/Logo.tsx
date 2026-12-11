import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/IMG-20261210-WA0073_1245405b.jpg';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'card' | 'seamless';
}

export function Logo({ className = '', size = 'md', variant = 'card' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-28',
    md: 'h-11 w-40',
    lg: 'h-12 sm:h-14 w-44 sm:w-52',
    xl: 'h-16 sm:h-[72px] w-60 sm:w-[272px]',
  }[size];

  const isSeamless = variant === 'seamless';
  const containerClasses = isSeamless
    ? 'bg-transparent'
    : `${size === 'xl' ? 'rounded-2xl' : size === 'sm' ? 'rounded-lg' : 'rounded-xl'} bg-white shadow-sm`;

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 select-none ${sizeClasses} ${containerClasses} ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="WealthOn"
        draggable={false}
        className={`w-full h-full object-cover object-center scale-[1.16] pointer-events-none ${
          isSeamless ? 'mix-blend-multiply' : ''
        }`}
      />
    </div>
  );
}

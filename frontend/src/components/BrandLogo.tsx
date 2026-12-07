import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const iconBox = size === 'sm' ? 'h-7 w-7 rounded-md' : 'h-8 w-8 rounded-lg';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconBox} bg-[#252525] flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <rect x="4" y="8" width="2.5" height="8" rx="1.25" fill="#F4F4F4" />
          <rect x="10.75" y="4" width="2.5" height="16" rx="1.25" fill="#F4F4F4" />
          <rect x="17.5" y="7" width="2.5" height="10" rx="1.25" fill="#F4F4F4" />
        </svg>
      </span>
      <span className={`font-heading font-bold tracking-tight text-[#252525] ${textSize}`}>
        Interview Analyzer
      </span>
    </span>
  );
};

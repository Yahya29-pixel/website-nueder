import React from 'react';
import { useAssets } from '../context/AssetContext';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

const DEFAULT_OFFICIAL_LOGO = '/assets/aistudio/logo_Nueder_JPG_aed4fb05.jpg';

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const { mediaOverrides } = useAssets();
  const logoSrc = mediaOverrides['brand_logo_official'] || DEFAULT_OFFICIAL_LOGO;

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-md overflow-hidden shrink-0 ${
          variant === 'light' ? 'bg-white p-0.5 shadow-xs' : 'bg-white'
        }`}
      >
        <img
          src={logoSrc}
          alt="PT Nueder Indonesia Official Logo"
          referrerPolicy="no-referrer"
          className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
        />
      </span>
      <span
        className={`font-display text-sm sm:text-base font-bold tracking-tight whitespace-nowrap ${
          variant === 'light' ? 'text-white' : 'text-[#071E43]'
        }`}
      >
        PT NUEDER INDONESIA
      </span>
    </span>
  );
};

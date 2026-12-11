import { useState } from 'react';
import { SITE_CONFIG } from '../data/site.js';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export default function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (SITE_CONFIG.logoSrc && !imgFailed) {
    return (
      <img
        src={SITE_CONFIG.logoSrc}
        alt={SITE_CONFIG.brand}
        onError={() => setImgFailed(true)}
        className={`w-auto object-contain block shrink-0 rounded-[6px] ${
          variant === 'footer' ? 'h-12' : 'h-10 sm:h-11'
        }`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center h-10 px-3.5 rounded-[10px] border border-dashed font-display font-bold text-xs sm:text-sm tracking-wider whitespace-nowrap shrink-0 ${
        variant === 'footer'
          ? 'border-[#FDD207]/60 bg-[#013D7D] text-[#FDD207]'
          : 'border-[#0152A7]/40 bg-[#D6E4F5]/45 text-[#0152A7]'
      }`}
    >
      WOLET LOGO
    </span>
  );
}

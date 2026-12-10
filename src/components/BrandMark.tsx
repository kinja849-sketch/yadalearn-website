import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'header' | 'footer';
  accentColor?: string;
}

/**
 * Official 3D twisted-balloon YadaLearn emblem & wordmark lockup
 * (`/assets/img/yadalearn-balloon-lockup.webp`), placed unboxed on the page.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 'header',
}) => {
  if (size === 'footer') {
    return (
      <div className={`select-none flex items-center ${className}`}>
        <img
          src="/assets/img/yadalearn-balloon-lockup.webp"
          alt="YadaLearn"
          className="w-full max-w-[21rem] sm:max-w-[29rem] lg:max-w-[40rem] xl:max-w-[46rem] h-auto object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/assets/img/yadalearn-balloon-lockup.webp"
        alt="YadaLearn"
        className="w-auto h-[2.25rem] sm:h-[2.6rem] lg:h-[3.15rem] object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
};

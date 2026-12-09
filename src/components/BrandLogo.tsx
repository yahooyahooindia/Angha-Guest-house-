import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Ornate Golden Hospitality / Lotus Arch Emblem */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-10 h-10 sm:w-11 sm:h-11 shrink-0'}
        aria-hidden="true"
      >
        <path
          d="M24 5C18.5 9.5 13 15 13 23C13 27.5 15.5 31 19 33"
          stroke="#C59B4F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M24 5C29.5 9.5 35 15 35 23C35 27.5 32.5 31 29 33"
          stroke="#C59B4F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M17 29V20.5C17 17 20 14 24 12C28 14 31 17 31 20.5V29"
          stroke="#193B2A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 29V22.5C21 20.8 22.3 19.5 24 19.5C25.7 19.5 27 20.8 27 22.5V29"
          stroke="#C59B4F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 36C15.5 33.5 20 33.5 24 36C28 33.5 32.5 33.5 36 36"
          stroke="#C59B4F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 40C18.5 38.2 21.5 38.2 24 40C26.5 38.2 29.5 38.2 32 40"
          stroke="#C59B4F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="24" cy="15.5" r="1.3" fill="#C59B4F" />
      </svg>

      <div className="h-8 w-px bg-[#D9D0BD] shrink-0" aria-hidden="true" />

      <div className="flex flex-col leading-none">
        <span className="font-serif font-semibold text-[15px] sm:text-[18px] tracking-[0.06em] text-[#193B2A] uppercase whitespace-nowrap">
          ANAGHA GUEST HOUSE
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-serif italic text-[#6D7A72] whitespace-nowrap">
          <span className="w-4 h-px bg-[#C59B4F]" aria-hidden="true" />
          <span>A Welcoming Stay</span>
          <span className="w-4 h-px bg-[#C59B4F]" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
};

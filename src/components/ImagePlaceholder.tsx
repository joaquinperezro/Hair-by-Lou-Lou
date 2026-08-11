import React from 'react';

interface ImagePlaceholderProps {
  label: string;
  category?: string;
  aspectRatio?: 'square' | 'portrait' | 'wide' | 'tall' | 'editorial' | 'hero' | 'banner';
  variant?: 'cream' | 'cocoa' | 'blush' | 'rose' | 'caramel';
  className?: string;
  iconType?: 'hair' | 'bottle' | 'salon' | 'journal' | 'quote' | 'sparkle';
  children?: React.ReactNode;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  label,
  category,
  aspectRatio = 'portrait',
  variant = 'blush',
  className = '',
  iconType = 'hair',
  children,
}) => {
  // Aspect ratio mapping
  const aspectClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    tall: 'aspect-[3/4]',
    editorial: 'aspect-[2/3]',
    wide: 'aspect-[16/10]',
    hero: 'aspect-[4/3] md:aspect-[16/10] lg:aspect-[16/9]',
    banner: 'aspect-[21/9]',
  }[aspectRatio];

  // Variant color mapping
  const bgColors = {
    cream: 'bg-[#F6F0E9] text-[#2D2421] border-[#E9D9CF]/60',
    cocoa: 'bg-[#3A2B27] text-[#F6F0E9] border-[#B98772]/30',
    blush: 'bg-[#E9D9CF]/40 text-[#2D2421] border-[#9C8173]/30',
    rose: 'bg-[#9C8173]/20 text-[#2D2421] border-[#9C8173]/40',
    caramel: 'bg-[#B98772]/15 text-[#2D2421] border-[#B98772]/30',
  }[variant];

  const strokeColor = variant === 'cocoa' ? '#E9D9CF' : '#B98772';

  return (
    <div
      className={`relative group overflow-hidden border flex flex-col justify-between p-6 transition-all duration-500 select-none ${aspectClasses} ${bgColors} ${className}`}
    >
      {/* Decorative background vector pattern (abstract hair waves & salon aesthetic lines) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25 group-hover:opacity-35 transition-opacity duration-700 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-50,100 C100,50 150,300 450,200 C300,400 150,450 -50,350 Z"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.75"
          strokeDasharray="4 4"
        />
        <path
          d="M0,250 C120,180 280,320 400,220"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <circle cx="320" cy="120" r="80" fill="none" stroke={strokeColor} strokeWidth="0.5" />
        <circle cx="320" cy="120" r="140" fill="none" stroke={strokeColor} strokeWidth="0.25" strokeDasharray="2 2" />
      </svg>

      {/* Top watermark / category */}
      <div className="z-10 flex items-center justify-between">
        {category && (
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-70">
            {category}
          </span>
        )}
        <div className="w-2 h-2 rounded-full bg-[#9C8173]/50 group-hover:scale-125 transition-transform duration-300" />
      </div>

      {/* Center visual icon placeholder */}
      <div className="z-10 my-auto flex flex-col items-center justify-center text-center p-4">
        {iconType === 'hair' && (
          <svg className="w-10 h-10 mb-3 opacity-60 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 2 6.5 5 8 1.5.8 2 2 2 3.5h6c0-1.5.5-2.7 2-3.5 3-1.5 5-4.5 5-8 0-5.5-4.5-10-10-10z" />
            <path d="M12 6c-2.5 0-4.5 2-4.5 4.5S9.5 15 12 15s4.5-2 4.5-4.5S14.5 6 12 6z" strokeDasharray="2 2" />
          </svg>
        )}
        {iconType === 'bottle' && (
          <svg className="w-10 h-10 mb-3 opacity-60 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="8" y="7" width="8" height="14" rx="2" />
            <path d="M10 7V4h4v3" />
            <path d="M9 2h6" />
            <line x1="8" y1="12" x2="16" y2="12" strokeDasharray="2 2" />
          </svg>
        )}
        {iconType === 'salon' && (
          <svg className="w-10 h-10 mb-3 opacity-60 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 1 9 9" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        )}
        {iconType === 'journal' && (
          <svg className="w-10 h-10 mb-3 opacity-60 group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        )}
        {iconType === 'quote' && (
          <span className="font-serif italic text-4xl text-[#B98772] opacity-50 mb-2">“</span>
        )}

        <p className="font-serif italic text-lg md:text-xl font-normal tracking-wide max-w-[200px]">
          {label}
        </p>
      </div>

      {/* Bottom label framing */}
      <div className="z-10 flex items-center justify-between pt-3 border-t border-current/10 text-[10px] tracking-[0.18em] uppercase opacity-60">
        <span>HAIR BY LOU LOU</span>
        <span>CONCEPT FRAME</span>
      </div>

      {children}
    </div>
  );
};

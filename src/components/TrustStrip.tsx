import React from 'react';

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-[#3A2B27] py-3.5 border-y border-[#B98772]/20 relative overflow-hidden select-none">
      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="flex animate-marquee shrink-0 items-center gap-6 sm:gap-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-wider uppercase text-[#F6F0E9] opacity-95">
                LOU LOU
              </span>
              <span className="text-[#B98772] text-base sm:text-xl opacity-60">✦</span>
            </React.Fragment>
          ))}
        </div>
        <div className="flex animate-marquee shrink-0 items-center gap-6 sm:gap-10" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-wider uppercase text-[#F6F0E9] opacity-95">
                LOU LOU
              </span>
              <span className="text-[#B98772] text-base sm:text-xl opacity-60">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};



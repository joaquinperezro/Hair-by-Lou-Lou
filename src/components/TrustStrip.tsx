import React from 'react';

export const TrustStrip: React.FC = () => {
  const items = [
    {
      num: '01',
      title: 'PROFESSIONALLY SELECTED',
      desc: 'Tested & verified in active salon chair practice',
    },
    {
      num: '02',
      title: 'SALON TRUSTED',
      desc: '100% authentic, high-concentration formulas',
    },
    {
      num: '03',
      title: 'AUSTRALIA-WIDE SHIPPING',
      desc: 'Free express delivery on orders over $120',
    },
    {
      num: '04',
      title: 'TRADE AVAILABLE',
      desc: 'Exclusive pricing for verified stylists',
    },
  ];

  return (
    <section className="bg-[#3A2B27] py-12 lg:py-16 border-b border-[#B98772]/10 relative overflow-hidden">
      {/* Background Ghost Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
        <span className="font-serif text-[18vw] leading-none whitespace-nowrap text-[#F6F0E9]">
          THE STANDARD
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Label */}
        <div className="flex items-center gap-6 mb-10 lg:mb-12">
          <h2 className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] text-[#B98772] uppercase whitespace-nowrap">
            THE LOU LOU STANDARD
          </h2>
          <div className="h-[1px] w-full max-w-xs sm:max-w-md bg-[#B98772]/20" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-10">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start text-left"
            >
              <span className="text-[12px] font-medium tracking-[0.2em] text-[#B98772] mb-6 opacity-90">
                {item.num}
              </span>
              <div className="w-8 h-[1px] bg-[#B98772]/60 mb-8" />
              <h3 className="text-xl lg:text-[22px] font-serif tracking-[0.05em] uppercase text-[#F6F0E9] mb-5 lg:mb-6 leading-[1.3] max-w-[260px]">
                {item.title}
              </h3>
              <p className="text-[13px] lg:text-[15px] text-[#E9D9CF]/70 font-light leading-relaxed max-w-[280px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


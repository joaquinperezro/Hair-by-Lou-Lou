import React from 'react';

export const WhyLouLouSection: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'PROFESSIONAL KNOWLEDGE',
      desc: 'Selected and tested by a working hair professional with years of active salon station experience.',
    },
    {
      num: '02',
      title: 'CURATED WITH PURPOSE',
      desc: 'No endless aisles or redundant fluff. Every product serves an explicit, proven fiber or scalp function.',
    },
    {
      num: '03',
      title: 'PERSONAL RECOMMENDATIONS',
      desc: 'Get tailored advice choosing the exact shampoo, mask, or serum for your porosity and texture.',
    },
    {
      num: '04',
      title: 'TRADE ACCESS',
      desc: 'Qualified hair professionals receive dedicated trade pricing, salon bulk ordering, and education.',
    },
  ];

  return (
    <section className="py-24 bg-[#3A2B27] text-[#F6F0E9] border-b border-[#B98772]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#9C8173] block mb-3">
            OUR DIFFERENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F6F0E9]">
            WHY HAIR BY LOU LOU?
          </h2>
          <div className="w-12 h-0.5 bg-[#B98772] mx-auto mt-4" />
        </div>

        {/* 4 Pillars Grid with Editorial Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="p-8 border border-[#B98772]/30 bg-[#3A2B27] rounded-3xl hover:border-[#9C8173] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="font-serif text-4xl lg:text-5xl font-light text-[#9C8173]/60 group-hover:text-[#9C8173] transition-colors block mb-4">
                  {item.num}
                </span>
                <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F6F0E9] uppercase mb-3">
                  {item.title}
                </h3>
                <p className="text-xs text-[#E9D9CF]/70 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#B98772]/20 flex items-center justify-between text-[10px] text-[#B98772] tracking-widest uppercase">
                <span>HAIR BY LOU LOU</span>
                <span>PILLAR {item.num}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

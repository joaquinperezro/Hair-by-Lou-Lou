import React from 'react';
import { ArrowRight } from 'lucide-react';
import salonImage from './salon-interior.png';

interface BrandStorySectionProps {
  onQuizClick: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({ onQuizClick }) => {
  const principles = [
    {
      num: '01',
      title: 'LISTEN',
      desc: 'Understanding your hair before recommending a product.',
    },
    {
      num: '02',
      title: 'TEST',
      desc: 'Products used and trusted in the salon.',
    },
    {
      num: '03',
      title: 'RECOMMEND',
      desc: 'Only what Lou Lou genuinely believes will help.',
    },
  ];

  return (
    <section id="about-section" className="py-16 lg:py-20 bg-[#F6F0E9] border-b border-[#E9D9CF]/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* LEFT: Clean, dominant photograph of the salon (~58% desktop width, exactly matching top-to-bottom of text) */}
          <div className="lg:col-span-7 relative w-full">
            <div className="rounded-xl lg:rounded-2xl overflow-hidden bg-[#E9D9CF]/30 w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:absolute lg:inset-0 shadow-sm">
              <img
                src={salonImage}
                alt="Hair by Lou Lou Salon interior"
                className="w-full h-full object-cover object-[center_30%]"
              />
            </div>
          </div>

          {/* RIGHT: Personal Editorial Story */}
          <div className="lg:col-span-5 flex flex-col space-y-6 lg:space-y-7 py-0">
            
            {/* Header Block */}
            <div className="space-y-4">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#B98772] uppercase block">
                BEHIND THE CHAIR
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2D2421] leading-[1.14] font-normal">
                It starts in the <br />
                <span className="italic font-normal text-[#B98772]">salon chair.</span>
              </h2>
            </div>

            {/* Introduction Story */}
            <p className="text-base sm:text-[17px] text-[#2D2421]/80 leading-relaxed font-normal">
              Lou Lou knows what works because she sees it every day. Every product in the boutique has earned its place through real salon use, client feedback and years behind the chair.
            </p>

            {/* Three Principles */}
            <div className="pt-4 border-t border-[#E9D9CF]/80">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
                {principles.map((p) => (
                  <div key={p.num} className="space-y-1.5">
                    <span className="font-serif text-2xl sm:text-3xl font-normal text-[#B98772] block leading-none">
                      {p.num}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#2D2421] uppercase">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#2D2421]/75 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Approach */}
            <div className="pt-4 border-t border-[#E9D9CF]/80 space-y-2">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#B98772] uppercase block">
                LOU LOU'S APPROACH
              </span>
              <p className="text-base sm:text-lg text-[#2D2421] leading-relaxed font-normal">
                Recommendations are based on what works in the salon — not simply what’s popular.
              </p>
            </div>

            {/* Editorial Navigation CTA */}
            <div className="pt-1">
              <button
                onClick={onQuizClick}
                className="group inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#2D2421] uppercase transition-colors hover:text-[#B98772] pb-1 border-b border-[#2D2421] hover:border-[#B98772]"
              >
                <span>DISCOVER LOU LOU'S PICKS</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#2D2421] group-hover:text-[#B98772]" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};



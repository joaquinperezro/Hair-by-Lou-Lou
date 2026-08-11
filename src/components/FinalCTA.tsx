import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onShopAllClick: () => void;
  onQuizClick: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onShopAllClick, onQuizClick }) => {
  return (
    <section className="py-24 bg-[#3A2B27] text-[#F6F0E9] relative overflow-hidden border-b border-[#B98772]/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#B98772]/20 border border-[#B98772]/40 text-[#9C8173]">
          <Sparkles className="w-4 h-4" />
          <span className="text-[10px] font-semibold tracking-[0.25em] uppercase">
            BOUTIQUE DISCOVERY
          </span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F6F0E9] leading-tight max-w-3xl mx-auto">
          FIND YOUR NEW <br />
          <span className="italic font-light text-[#9C8173]">HAIRCARE FAVOURITES.</span>
        </h2>

        <p className="text-base text-[#E9D9CF]/80 max-w-xl mx-auto font-normal leading-relaxed">
          Shop the exact formulas trusted, tested, and recommended daily at Hair by Lou Lou.
          Enjoy free Australia-wide express shipping on orders over $120.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onShopAllClick}
            className="w-full sm:w-auto px-10 py-4 bg-[#9C8173] rounded-xl text-[#2D2421] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#F6F0E9] transition-all duration-300 shadow-lg flex items-center justify-center gap-3"
          >
            <span>SHOP ALL PRODUCTS</span>
            <ArrowRight className="w-4 h-4 text-[#2D2421]" />
          </button>

          <button
            onClick={onQuizClick}
            className="w-full sm:w-auto px-8 py-4 border border-[#9C8173] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#9C8173]/20 transition-all duration-300"
          >
            TAKE HAIR MATCH QUIZ
          </button>
        </div>

      </div>
    </section>
  );
};

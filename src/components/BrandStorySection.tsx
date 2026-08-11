import React from 'react';
import { ArrowRight, Scissors, Sparkles, HeartHandshake } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

interface BrandStorySectionProps {
  onQuizClick: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({ onQuizClick }) => {
  return (
    <section id="about-section" className="py-24 bg-[#F6F0E9] border-b border-[#E9D9CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 shadow-xl rounded-2xl overflow-hidden">
              <ImagePlaceholder
                label="LOU LOU IN THE SALON STYLING CHAIR"
                category="BEHIND THE CHAIR"
                aspectRatio="portrait"
                variant="rose"
                iconType="salon"
                className="min-h-[480px]"
              />
            </div>

            {/* Overlapping Secondary Accent Frame */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 w-2/3 z-20 shadow-2xl border-2 border-[#F6F0E9] rounded-2xl overflow-hidden">
              <ImagePlaceholder
                label="CLIENT CONSULTATION & FORMULA TESTING"
                category="SALON RITUAL"
                aspectRatio="square"
                variant="cocoa"
                iconType="hair"
              />
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 pt-6 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9D9CF]/50 border border-[#9C8173]/30 rounded-full">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#2D2421] uppercase">
                THE LOU LOU PHILOSOPHY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2D2421] leading-[1.12]">
              PROFESSIONAL PRODUCTS. <br />
              <span className="italic font-light text-[#B98772]">PERSONALLY RECOMMENDED.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#2D2421]/80 leading-relaxed font-normal">
              Hair by Lou Lou was born directly out of the salon chair. After years of listening to clients struggle with over-promising retail products and confusing ingredient labels, Lou Lou curated a refined line of active formulas she personally trusts, uses daily, and recommends to her clients.
            </p>

            <p className="text-sm sm:text-base text-[#2D2421]/80 leading-relaxed font-normal">
              We do not stock hundreds of redundant brands. Instead, every bottle in our boutique represents a time-tested salon staple engineered for visible fiber restoration, scalp balance, and effortless daily manageability.
            </p>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E9D9CF]">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#B98772] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#2D2421]">
                    Salon-Grade Potency
                  </h4>
                  <p className="text-xs text-[#2D2421]/70 mt-1">
                    High active concentration for real fiber bond recovery.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#B98772] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#2D2421]">
                    Personalized Guidance
                  </h4>
                  <p className="text-xs text-[#2D2421]/70 mt-1">
                    Custom recommendations matching your exact porosity and texture.
                  </p>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-4">
              <button
                onClick={onQuizClick}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#3A2B27] rounded-xl text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-all duration-300"
              >
                <span>GET A PERSONAL RECOMMENDATION</span>
                <ArrowRight className="w-4 h-4 text-[#E9D9CF]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

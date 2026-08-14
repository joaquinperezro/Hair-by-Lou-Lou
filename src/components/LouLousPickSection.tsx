import React from 'react';
import { Star, ShoppingBag, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface LouLousPickSectionProps {
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const LouLousPickSection: React.FC<LouLousPickSectionProps> = ({
  onQuickAdd,
  onQuickView,
}) => {
  // Find Lou Lou's pick from mock data
  const pickProduct = PRODUCTS.find((p) => p.isLouLousPick) || PRODUCTS[4];

  return (
    <section className="py-24 bg-[#E9D9CF]/30 border-b border-[#E9D9CF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-[0.25em] uppercase mb-3 rounded-full">
            EXPERT SPOTLIGHT
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2421]">
            LOU LOU'S PICK
          </h2>
          <p className="text-sm text-[#2D2421]/70 mt-2 max-w-md mx-auto">
            The single most requested station treatment at Hair by Lou Lou.
          </p>
        </div>

        {/* Featured Card */}
        <div className="bg-[#F6F0E9] border border-[#9C8173]/50 p-6 sm:p-10 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-[32px]">
          
          {/* Left Product Image Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative shadow-md cursor-pointer rounded-2xl overflow-hidden aspect-[4/5] bg-[#E9D9CF]/40 p-6 flex items-center justify-center" onClick={() => onQuickView(pickProduct)}>
              {pickProduct.imageUrl ? (
                <img
                  src={pickProduct.imageUrl}
                  alt={pickProduct.name}
                  className="w-full h-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-500 drop-shadow-lg"
                />
              ) : (
                <ImagePlaceholder
                  label={pickProduct.name}
                  category="SIGNATURE SALON FORMULA"
                  aspectRatio="portrait"
                  variant="rose"
                  iconType="bottle"
                  className="min-h-[400px]"
                />
              )}
              {pickProduct.badge && (
                <span className="absolute top-4 left-4 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-widest uppercase px-3 py-1 z-10 shadow-sm rounded-full">
                  {pickProduct.badge}
                </span>
              )}
            </div>
          </div>

          {/* Right Product Details & Quote */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center gap-2 text-[#B98772] text-xs font-medium">
              <div className="flex items-center rounded-[32px]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#B98772]" />
                ))}
              </div>
              <span className="text-[#2D2421] font-semibold">5.0 / 5.0</span>
              <span className="text-[#2D2421]/50">({pickProduct.reviewsCount} Verified Reviews)</span>
            </div>

            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#2D2421] font-normal leading-tight">
                {pickProduct.name}
              </h3>
              <p className="text-sm text-[#B98772] font-medium tracking-wider uppercase mt-1">
                {pickProduct.subtitle}
              </p>
            </div>

            {/* Personal Quote Block */}
            <div className="bg-[#E9D9CF]/40 border-l-2 border-[#B98772] p-5 my-4 rounded-xl">
              <p className="font-serif italic text-base sm:text-lg text-[#2D2421] leading-relaxed">
                “{pickProduct.louLouNote}”
              </p>
              <span className="block mt-3 text-xs font-semibold tracking-[0.2em] text-[#B98772] uppercase font-sans">
                — LOU LOU, FOUNDER & MASTER STYLIST
              </span>
            </div>

            {/* Benefits List */}
            <div className="space-y-2 py-2">
              {pickProduct.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-[#2D2421]/80">
                  <CheckCircle2 className="w-4 h-4 text-[#B98772] shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Price & CTA */}
            <div className="pt-6 border-t border-[#E9D9CF] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#2D2421]/60 block">PRICE</span>
                <span className="text-2xl font-semibold text-[#2D2421]">
                  ${pickProduct.price}.00 AUD
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onQuickView(pickProduct)}
                  className="px-6 py-3.5 border border-[#2D2421] rounded-xl text-[#2D2421] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#3A2B27] hover:text-[#F6F0E9] transition-colors"
                >
                  DETAILS
                </button>
                <button
                  onClick={() => onQuickAdd(pickProduct)}
                  className="px-8 py-3.5 bg-[#3A2B27] rounded-xl text-[#F6F0E9] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>SHOP THIS PRODUCT</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

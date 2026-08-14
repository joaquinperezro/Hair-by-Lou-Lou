import React, { useState, useEffect } from 'react';
import defaultProductImg from './0e8011e1-2c96-4240-ae06-0815a9c2358b.png';
import defaultBeautyImg from './64c95f11-0455-4ff1-bd37-0c248ee799ec.png';

interface HeroProps {
  onShopClick: () => void;
  onBestsellersClick?: () => void;
  onQuizClick?: () => void;
  productImgSrc?: string;
  beautyImgSrc?: string;
  productImgPosition?: string;
  beautyImgPosition?: string;
}

export const Hero: React.FC<HeroProps> = ({
  onShopClick,
  productImgSrc = defaultProductImg,
  beautyImgSrc = defaultBeautyImg,
  productImgPosition = 'object-center',
  beautyImgPosition = 'object-center',
}) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className={`relative bg-[#F7F1EA] pt-0 lg:pt-5 pb-6 lg:pb-16 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* MOBILE HERO: Clean Two-Part Stack (Full-bleed image on top, left-aligned text block below) */}
      <div className="lg:hidden w-full flex flex-col">
        {/* 1. Uninterrupted Full-Bleed Image on Top with rounded top corners only */}
        <div className="w-full h-[38svh] min-h-[250px] max-h-[320px] sm:h-[360px] overflow-hidden rounded-t-[20px] bg-[#E8D5CE]/30">
          <img
            src={beautyImgSrc}
            alt="Hair by Lou Lou Editorial Beauty"
            className={`w-full h-full object-cover ${beautyImgPosition}`}
          />
        </div>

        {/* 2. Text Content on Plain Soft Cream Background */}
        <div className="w-full bg-[#F7F1EA] px-6 py-6 sm:px-8 sm:py-8 flex flex-col items-start text-left">
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#C89A91] uppercase block mb-2 sm:mb-2.5">
            PROFESSIONAL HAIRCARE
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#30231F] font-normal leading-[1.12] tracking-tight mb-5 sm:mb-6">
            CURATED BY LOU LOU.
          </h1>

          <button
            onClick={onShopClick}
            className="w-full sm:w-auto px-10 py-3.5 sm:py-4 bg-[#30231F] text-[#F7F1EA] text-xs font-semibold tracking-[0.22em] uppercase rounded-xl hover:bg-[#AD8064] transition-all duration-300 shadow-xs text-center"
          >
            SHOP HAIRCARE
          </button>
        </div>
      </div>

      {/* DESKTOP HERO: Dual-Image Diagonal Split Layout */}
      <div className="hidden lg:block max-w-[1800px] mx-auto px-8">
        <div className="relative w-full h-[82vh] min-h-[600px]">
          
          {/* PRODUCT IMAGE CARD (Left Card - Fully Rounded Outer Corners, Diagonal Inner Cut) */}
          <div className="hero-product-card absolute top-0 bottom-0 left-0 w-[65%] h-full rounded-[44px] overflow-hidden bg-[#E8D5CE]/30 border border-[#C89A91]/20 shadow-sm z-10 [clip-path:polygon(0_0,calc(89.23%_+_48px)_0,calc(89.23%_-_72px)_100%,0_100%)]">
            
            {/* Product Image */}
            {productImgSrc && (
              <img
                src={productImgSrc}
                alt="Hair by Lou Lou Curated Professional Haircare"
                className={`absolute inset-0 w-full h-full object-cover ${productImgPosition} transition-transform duration-[10s] hover:scale-105`}
              />
            )}

            {/* Floating Frosted Glass Content Card on Desktop */}
            <div className="absolute inset-0 flex items-center justify-start p-10 pl-8 pb-12 xl:pl-10 z-20 pointer-events-none">
              <div className="bg-gradient-to-br from-[#FFF8F0]/30 via-[#FFF8F0]/10 to-transparent backdrop-blur-2xl border border-white/20 shadow-[0_12px_40px_rgba(48,35,31,0.08),inset_0_1px_1px_rgba(255,255,255,0.6)] rounded-[36px] p-10 w-full max-w-[360px] xl:max-w-[400px] pointer-events-auto text-left">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase block mb-5">
                  PROFESSIONAL HAIRCARE
                </span>

                <h2 className="font-serif text-5xl xl:text-[54px] text-[#2D2421] font-normal leading-[1.06] mb-6">
                  CURATED<br />BY LOU LOU.
                </h2>

                <p className="text-sm lg:text-base text-[#2D2421]/80 font-normal leading-relaxed mb-9 max-w-none">
                  The products we use, trust and recommend in the salon chair.
                </p>

                <button
                  onClick={onShopClick}
                  className="w-auto px-16 py-4 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.22em] uppercase rounded-xl hover:bg-[#B98772] transition-all duration-300 shadow-sm hover:shadow"
                >
                  SHOP HAIRCARE
                </button>
              </div>
            </div>

          </div>

          {/* BEAUTY IMAGE CARD (Right Card on Desktop) */}
          <div className="hero-beauty-card flex absolute top-0 bottom-0 right-0 w-[48%] h-full rounded-[44px] overflow-hidden bg-[#E8D5CE]/30 border border-[#C89A91]/15 shadow-sm z-0 [clip-path:polygon(calc(12.5%_+_72px)_0,100%_0,100%_100%,calc(12.5%_-_48px)_100%)] items-center justify-center">
            {beautyImgSrc && (
              <img
                src={beautyImgSrc}
                alt="Hair by Lou Lou Editorial Beauty"
                className={`w-full h-full object-cover ${beautyImgPosition} transition-transform duration-[10s] hover:scale-105`}
              />
            )}
          </div>

        </div>
      </div>

    </section>
  );
};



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
    <section className={`relative bg-[#F6F0E9] pt-3 pb-10 lg:pt-5 lg:pb-16 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Stage / Container */}
        <div className="relative w-full flex flex-col lg:block min-h-[600px] lg:h-[82vh] gap-6 lg:gap-0">
          
          {/* PRODUCT IMAGE CARD (Left Card - Fully Rounded Outer Corners, Diagonal Inner Cut) */}
          <div className="hero-product-card relative lg:absolute lg:top-0 lg:bottom-0 lg:left-0 lg:w-[65%] h-[580px] lg:h-full rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] overflow-hidden bg-[#E9D9CF]/40 border border-[#B98772]/15 shadow-sm order-1 lg:order-none z-10 lg:[clip-path:polygon(0_0,calc(89.23%_+_48px)_0,calc(89.23%_-_72px)_100%,0_100%)] flex items-center justify-center lg:justify-start">
            
            {/* Product Placeholder Label */}
            {!productImgSrc && (
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:pr-16">
                <span className="text-[#2D2421]/35 text-xs font-semibold tracking-[0.22em] uppercase select-none text-center">
                  [ HERO PRODUCT IMAGE ]
                </span>
              </div>
            )}

            {/* Product Image */}
            {productImgSrc && (
              <img
                src={productImgSrc}
                alt="Hair by Lou Lou Curated Professional Haircare"
                className={`absolute inset-0 w-full h-full object-cover ${productImgPosition} transition-transform duration-[10s] hover:scale-105`}
              />
            )}

            {/* Floating Frosted Glass Content Card */}
            <div className="relative lg:absolute inset-0 flex items-center justify-center lg:justify-start p-6 sm:p-10 lg:pl-8 lg:pb-12 xl:pl-10 z-20 pointer-events-none">
              <div className="bg-gradient-to-br from-[#FFF8F0]/30 via-[#FFF8F0]/10 to-transparent backdrop-blur-2xl backdrop-saturate-[1.1] border border-white/20 shadow-[0_12px_40px_rgba(48,35,31,0.08),inset_0_1px_1px_rgba(255,255,255,0.6)] rounded-[26px] sm:rounded-[30px] lg:rounded-[36px] p-7 sm:p-9 lg:p-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[360px] xl:max-w-[400px] pointer-events-auto">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase block mb-3.5 lg:mb-5">
                  PROFESSIONAL HAIRCARE
                </span>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] text-[#2D2421] font-normal leading-[1.06] mb-4 lg:mb-6">
                  CURATED<br />BY LOU LOU.
                </h2>

                <p className="text-sm lg:text-base text-[#2D2421]/80 font-normal leading-relaxed mb-7 lg:mb-9 max-w-xs sm:max-w-none">
                  The products we use, trust and recommend in the salon chair.
                </p>

                <button
                  onClick={onShopClick}
                  className="w-full sm:w-auto px-12 sm:px-16 py-4 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.22em] uppercase rounded-xl hover:bg-[#B98772] transition-all duration-300 shadow-sm hover:shadow"
                >
                  SHOP HAIRCARE
                </button>
              </div>
            </div>

          </div>

          {/* BEAUTY IMAGE CARD (Right Card - Fully Rounded Outer Corners, Diagonal Inner Cut) */}
          <div className="hero-beauty-card relative lg:absolute lg:top-0 lg:bottom-0 lg:right-0 lg:w-[48%] h-[480px] lg:h-full rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] overflow-hidden bg-[#E9D9CF]/30 border border-[#B98772]/15 shadow-sm order-2 lg:order-none z-0 lg:[clip-path:polygon(calc(12.5%_+_72px)_0,100%_0,100%_100%,calc(12.5%_-_48px)_100%)] flex items-center justify-center">
            
            {/* Beauty Placeholder Label */}
            {!beautyImgSrc && (
              <div className="w-full h-full flex items-center justify-center p-6 lg:pl-16">
                <span className="text-[#2D2421]/35 text-xs font-semibold tracking-[0.22em] uppercase select-none text-center">
                  [ HERO BEAUTY IMAGE ]
                </span>
              </div>
            )}

            {/* Beauty Image */}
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



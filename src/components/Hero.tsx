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
    <section className={`relative bg-[#F7F1EA] pt-0 lg:pt-5 pb-6 sm:pb-8 lg:pb-16 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-[1800px] mx-auto px-0 lg:px-8">
        
        {/* Hero Stage / Container: Full-bleed on mobile, constrained & padded on desktop */}
        <div className="relative w-full h-[calc(100svh-110px)] min-h-[460px] max-h-[540px] sm:max-h-[580px] lg:h-[82vh] lg:min-h-[600px] lg:max-h-none">
          
          {/* MAIN HERO CARD (On mobile: Single full-bleed portrait model shot; on desktop: 65% width with diagonal cut) */}
          <div className="hero-product-card relative lg:absolute lg:top-0 lg:bottom-0 lg:left-0 lg:w-[65%] w-full h-full rounded-none lg:rounded-[44px] overflow-hidden bg-[#E8D5CE]/30 border-0 lg:border lg:border-[#C89A91]/20 shadow-none lg:shadow-sm z-10 lg:[clip-path:polygon(0_0,calc(89.23%_+_48px)_0,calc(89.23%_-_72px)_100%,0_100%)]">
            
            {/* Mobile Image: Portrait-orientation model shot (Full-bleed) */}
            <img
              src={beautyImgSrc}
              alt="Hair by Lou Lou Editorial Beauty Portrait"
              className={`lg:hidden absolute inset-0 w-full h-full object-cover ${beautyImgPosition}`}
            />

            {/* Desktop Image: Curated product & lifestyle shot */}
            <img
              src={productImgSrc}
              alt="Hair by Lou Lou Curated Professional Haircare"
              className={`hidden lg:block absolute inset-0 w-full h-full object-cover ${productImgPosition} transition-transform duration-[10s] hover:scale-105`}
            />

            {/* Subtle Gradient Overlay on Mobile behind card area for legibility */}
            <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#201614]/85 via-[#201614]/25 to-transparent pointer-events-none z-10" />

            {/* Overlaid Content Card: Anchored to bottom 25-30% of image on mobile, floating on desktop */}
            <div className="absolute inset-x-0 bottom-0 lg:inset-0 flex items-end lg:items-center justify-center lg:justify-start p-4 sm:p-6 lg:p-10 lg:pl-8 lg:pb-12 xl:pl-10 z-20 pointer-events-none">
              <div className="bg-[#FFF8F0]/95 lg:bg-gradient-to-br lg:from-[#FFF8F0]/30 lg:via-[#FFF8F0]/10 lg:to-transparent backdrop-blur-xl lg:backdrop-blur-2xl border border-white/60 lg:border-white/20 shadow-[0_12px_36px_rgba(32,22,20,0.22),inset_0_1px_1px_rgba(255,255,255,0.8)] rounded-[22px] sm:rounded-[26px] lg:rounded-[36px] p-5 sm:p-7 lg:p-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[360px] xl:max-w-[400px] pointer-events-auto text-left">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#C89A91] uppercase block mb-1.5 sm:mb-2 lg:mb-5">
                  PROFESSIONAL HAIRCARE
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl xl:text-[54px] text-[#30231F] font-normal leading-[1.08] mb-3.5 sm:mb-4 lg:mb-6">
                  CURATED<br className="hidden sm:inline" /> BY LOU LOU.
                </h2>

                <button
                  onClick={onShopClick}
                  className="w-full sm:w-auto px-8 sm:px-14 py-3 sm:py-3.5 lg:py-4 bg-[#30231F] text-[#F7F1EA] text-xs font-semibold tracking-[0.22em] uppercase rounded-xl hover:bg-[#AD8064] transition-all duration-300 shadow-sm hover:shadow text-center"
                >
                  SHOP HAIRCARE
                </button>
              </div>
            </div>

          </div>

          {/* BEAUTY IMAGE CARD (Right Card on Desktop Only - completely removed from mobile flow) */}
          <div className="hero-beauty-card hidden lg:flex absolute top-0 bottom-0 right-0 w-[48%] h-full rounded-[44px] overflow-hidden bg-[#E8D5CE]/30 border border-[#C89A91]/15 shadow-sm z-0 [clip-path:polygon(calc(12.5%_+_72px)_0,100%_0,100%_100%,calc(12.5%_-_48px)_100%)] items-center justify-center">
            
            {/* Beauty Placeholder Label */}
            {!beautyImgSrc && (
              <div className="w-full h-full flex items-center justify-center p-6 lg:pl-16">
                <span className="text-[#30231F]/35 text-xs font-semibold tracking-[0.22em] uppercase select-none text-center">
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



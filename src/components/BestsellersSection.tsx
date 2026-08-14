import React, { useState, useRef, useEffect } from 'react';
import { Star, ShoppingBag, Eye, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface BestsellersSectionProps {
  products: Product[];
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenAllProducts: () => void;
}

export const BestsellersSection: React.FC<BestsellersSectionProps> = ({
  products,
  onQuickAdd,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  onOpenAllProducts,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const categories = ['All', 'Shampoo', 'Conditioner', 'Treatments', 'Styling', 'Scalp Care'];
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);
    
  const displayProducts = filteredProducts.slice(0, 8);

  const handleAdd = (product: Product) => {
    onQuickAdd(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = scrollLeft / (scrollWidth - clientWidth);
      setScrollProgress(progress || 0);
    }
  };

  useEffect(() => {
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => ref.removeEventListener('scroll', handleScroll);
    }
  }, [filteredProducts]);

  return (
    <section id="bestsellers-section" className="py-20 bg-[#F6F0E9] border-b border-[#E9D9CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#B98772] block mb-2">
              CURATED SELECTION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2421]">
              THE PRODUCTS WE LOVE
            </h2>
            <p className="text-sm text-[#2D2421]/70 mt-2 max-w-lg font-normal">
              A selection of salon favourites, chosen by Lou Lou for high performance and restorative results.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E9D9CF] pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'text-[#2D2421] border-b-2 border-[#2D2421] font-semibold'
                    : 'text-[#2D2421]/60 hover:text-[#2D2421]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel & Controls */}
        <div className="relative group">
          {/* Scroll Area */}
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 lg:gap-8 pb-8 hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayProducts.map((product) => {
              const isJustAdded = addedId === product.id;
              return (
                <div
                  key={product.id}
                  className="group flex flex-col items-center text-center transition-all duration-300 w-[85vw] sm:w-[45vw] lg:w-[calc(25%-1.5rem)] shrink-0 snap-start"
                >
                  {/* Product Image Frame */}
                  <div 
                    className="relative overflow-hidden mb-6 cursor-pointer rounded-[24px] bg-[#E9D9CF]/30 w-full aspect-[4/5] flex items-center justify-center p-6 group-hover:bg-[#E9D9CF]/40 transition-colors"
                    onClick={() => onQuickView(product)}
                  >
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                      />
                    ) : (
                      <div className="w-full h-full border border-[#9C8173]/20 rounded-[20px] flex items-center justify-center flex-col gap-4 text-[#2D2421]/30 transition-transform duration-500 group-hover:scale-105">
                        <svg className="w-20 h-20 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <rect x="8" y="7" width="8" height="14" rx="2" />
                          <path d="M10 7V4h4v3" />
                          <path d="M9 2h6" />
                          <line x1="8" y1="12" x2="16" y2="12" strokeDasharray="2 2" />
                        </svg>
                        <span className="font-serif italic text-xl opacity-40 text-center px-4 leading-tight">{product.name}</span>
                      </div>
                    )}

                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute top-4 left-4 bg-[#3A2B27] text-[#F6F0E9] text-[9px] font-semibold tracking-widest uppercase px-3 py-1.5 z-10 rounded-full shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    
                    {/* Quick Action Overlay on Hover */}
                    <div className="absolute inset-0 bg-[#3A2B27]/0 group-hover:bg-[#3A2B27]/5 transition-colors duration-500 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 pointer-events-none">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAdd(product);
                        }}
                        className="w-full bg-[#3A2B27] text-[#F6F0E9] py-3.5 rounded-xl text-[11px] pointer-events-auto font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-500 ease-out flex items-center justify-center gap-2"
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            ADDED
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            QUICK ADD
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Text Info */}
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B98772] uppercase block mb-1.5 opacity-80">
                    {product.category}
                  </span>
                  
                  <h3
                    onClick={() => onQuickView(product)}
                    className="font-serif text-xl lg:text-2xl text-[#2D2421] font-normal leading-tight group-hover:text-[#B98772] transition-colors cursor-pointer mb-2"
                  >
                    {product.name}
                  </h3>
                  
                  <div className="flex items-baseline justify-center gap-2 mt-1">
                    <span className="text-sm font-semibold text-[#2D2421]">
                      ${product.price}.00
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-[#2D2421]/40 line-through">
                        ${product.originalPrice}.00
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-4">
            {/* Progress Bar */}
            <div className="flex-1 max-w-sm h-0.5 bg-[#E9D9CF] rounded-full overflow-hidden mx-auto lg:mx-0">
              <div 
                className="h-full bg-[#3A2B27] transition-all duration-300 ease-out" 
                style={{ width: `${Math.max(5, scrollProgress * 100)}%` }}
              />
            </div>
            
            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => scroll('left')}
                className="w-10 h-10 flex items-center justify-center border border-[#9C8173]/30 rounded-full text-[#2D2421] hover:bg-[#3A2B27] hover:text-[#F6F0E9] hover:border-[#3A2B27] transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
                disabled={scrollProgress === 0}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-10 h-10 flex items-center justify-center border border-[#9C8173]/30 rounded-full text-[#2D2421] hover:bg-[#3A2B27] hover:text-[#F6F0E9] hover:border-[#3A2B27] transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
                disabled={scrollProgress >= 0.99}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* View All CTA */}
        <div className="mt-14 text-center hidden">
          <button
            onClick={onOpenAllProducts}
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#2D2421] rounded-xl text-[#2D2421] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#3A2B27] hover:text-[#F6F0E9] transition-all duration-300"
          >
            <span>VIEW ALL PRODUCTS ({products.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

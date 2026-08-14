import React, { useState } from 'react';
import { X, Star, ShoppingBag, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Product } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'howToUse'>('benefits');

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2B27]/70 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden rounded-[28px] animate-in zoom-in-95 duration-200 my-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#F6F0E9] text-[#2D2421] border border-[#E9D9CF] hover:text-[#B98772] transition-colors rounded-full shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-10 max-h-[85vh] overflow-y-auto">
          
          {/* Left Column Image */}
          <div className="md:col-span-5">
            <div className="w-full h-full min-h-[350px] aspect-[4/5] bg-[#E9D9CF]/30 rounded-2xl overflow-hidden p-6 flex items-center justify-center">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-md"
                />
              ) : (
                <ImagePlaceholder
                  label={product.name}
                  category={product.category}
                  aspectRatio="portrait"
                  variant="rose"
                  iconType="bottle"
                  className="w-full h-full min-h-[350px] rounded-2xl overflow-hidden"
                />
              )}
            </div>
          </div>

          {/* Right Column Product Specs */}
          <div className="md:col-span-7 space-y-5">
            
            <div className="flex items-center gap-2 text-[#B98772] text-xs">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current text-[#B98772]" />
                ))}
              </div>
              <span className="font-semibold text-[#2D2421]">{product.rating}</span>
              <span className="text-[#2D2421]/50">({product.reviewsCount} Reviews)</span>
            </div>

            <div>
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase block mb-1">
                {product.category} · {product.size}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2D2421] font-normal leading-tight">
                {product.name}
              </h2>
              <p className="text-xs text-[#2D2421]/70 mt-1 font-medium">
                {product.subtitle}
              </p>
            </div>

            <div className="text-2xl font-bold text-[#2D2421]">
              ${product.price}.00 AUD
            </div>

            <p className="text-xs text-[#2D2421]/80 leading-relaxed font-normal">
              {product.description}
            </p>

            <div className="bg-[#E9D9CF]/30 p-3 border border-[#9C8173]/30 text-xs text-[#2D2421] space-y-1 rounded-xl">
              <span className="font-semibold uppercase text-[10px] tracking-wider text-[#B98772] block">
                SUITABLE FOR
              </span>
              <p className="font-medium">{product.hairType}</p>
            </div>

            {/* Tabs for Benefits / How to Use */}
            <div className="border-b border-[#E9D9CF] flex gap-6 pt-2">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`pb-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === 'benefits'
                    ? 'border-b-2 border-[#2D2421] text-[#2D2421]'
                    : 'text-[#2D2421]/50 hover:text-[#2D2421]'
                }`}
              >
                KEY BENEFITS
              </button>
              <button
                onClick={() => setActiveTab('howToUse')}
                className={`pb-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  activeTab === 'howToUse'
                    ? 'border-b-2 border-[#2D2421] text-[#2D2421]'
                    : 'text-[#2D2421]/50 hover:text-[#2D2421]'
                }`}
              >
                SALON APPLICATION
              </button>
            </div>

            {activeTab === 'benefits' ? (
              <ul className="space-y-2 py-2">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#2D2421]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#B98772] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#2D2421]/80 leading-relaxed py-2 font-normal italic">
                “{product.howToUse}”
              </p>
            )}

            {/* Quantity + Add Button */}
            <div className="pt-4 border-t border-[#E9D9CF] flex items-center gap-4">
              <div className="flex items-center border border-[#2D2421]/30 bg-[#F6F0E9] rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-xs font-bold text-[#2D2421] hover:bg-[#E9D9CF]/50"
                >
                  -
                </button>
                <span className="px-4 text-xs font-semibold text-[#2D2421]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-xs font-bold text-[#2D2421] hover:bg-[#E9D9CF]/50"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 shadow-md rounded-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO BAG · ${(product.price * quantity).toFixed(2)} AUD</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

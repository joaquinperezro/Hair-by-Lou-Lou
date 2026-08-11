import React, { useState } from 'react';
import { Search, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onQuickView,
  onQuickAdd,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim() === ''
    ? []
    : PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        p.hairType.toLowerCase().includes(query.toLowerCase())
      );

  const popularSearches = ['Scalp Serum', 'Bleach Repair', 'Heat Protectant', 'Sulfate-Free Shampoo', 'Volume Powder'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2B27]/70 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden rounded-[24px] animate-in zoom-in-95 duration-200">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E9D9CF] flex items-center gap-3 bg-[#F6F0E9]">
          <Search className="w-5 h-5 text-[#B98772]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, hair concerns, formulas..."
            className="w-full bg-transparent text-base sm:text-lg text-[#2D2421] placeholder-[#2D2421]/40 focus:outline-none font-serif"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs uppercase text-[#2D2421]/50 hover:text-[#2D2421] font-semibold"
            >
              CLEAR
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 text-[#2D2421] hover:text-[#B98772] transition-colors rounded-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase mb-3">
                  POPULAR SEARCHES
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 bg-[#E9D9CF]/40 hover:bg-[#E9D9CF] text-xs text-[#2D2421] font-medium transition-colors rounded-xl"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase mb-3">
                  TRENDING SALON FORMULAS
                </p>
                <div className="space-y-3">
                  {PRODUCTS.slice(0, 3).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="flex items-center justify-between p-3 border border-[#E9D9CF] hover:border-[#B98772] cursor-pointer bg-[#F6F0E9] transition-colors rounded-xl"
                    >
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-[#B98772] tracking-wider block">
                          {product.category}
                        </span>
                        <h4 className="font-serif text-base text-[#2D2421]">
                          {product.name}
                        </h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-[#2D2421]">
                          ${product.price}.00
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#B98772]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="font-serif text-2xl text-[#2D2421]">
                No matching products found.
              </p>
              <p className="text-xs text-[#2D2421]/60">
                Try searching for 'Shampoo', 'Mask', 'Scalp', or 'Heat'.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B98772] uppercase">
                SEARCH RESULTS ({results.length})
              </p>
              <div className="grid grid-cols-1 gap-3">
                {results.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-colors rounded-xl"
                  >
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                    >
                      <span className="text-[9px] uppercase font-semibold text-[#B98772] tracking-wider block">
                        {product.category} · {product.hairType}
                      </span>
                      <h4 className="font-serif text-lg text-[#2D2421]">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#2D2421]/70">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      <span className="text-sm font-semibold text-[#2D2421]">
                        ${product.price}.00 AUD
                      </span>
                      <button
                        onClick={() => {
                          onQuickAdd(product);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        ADD
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

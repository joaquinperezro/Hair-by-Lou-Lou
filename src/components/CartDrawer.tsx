import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onOpenQuiz: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenQuiz,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 120;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LOULOU10') {
      setDiscount(0.10);
      setPromoMessage('10% VIP Discount Applied!');
    } else if (promoCode.trim().toUpperCase() === 'TRADEPRO') {
      setDiscount(0.20);
      setPromoMessage('20% Trade Discount Applied!');
    } else {
      setPromoMessage('Invalid promo code. Try LOULOU10');
    }
  };

  const finalTotal = subtotal * (1 - discount);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2B27]/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F6F0E9] shadow-2xl flex flex-col justify-between border-l border-[#E9D9CF] rounded-l-3xl">
          
          {/* Header */}
          <div className="p-6 border-b border-[#E9D9CF] bg-[#F6F0E9]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#2D2421]" />
                <h2 className="font-serif text-2xl text-[#2D2421] font-normal uppercase">
                  YOUR BAG ({items.reduce((sum, i) => sum + i.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[#2D2421] hover:text-[#B98772] transition-colors"
                aria-label="Close Bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="mt-4 bg-[#E9D9CF]/40 p-3 border border-[#9C8173]/30">
              <div className="flex justify-between text-[11px] font-semibold tracking-wider text-[#2D2421] uppercase mb-1.5">
                <span>
                  {amountNeeded === 0
                    ? '🎉 YOU HAVE UNLOCKED FREE EXPRESS SHIPPING!'
                    : `ADD $${amountNeeded}.00 AUD FOR FREE EXPRESS SHIPPING`}
                </span>
                <span>{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#E9D9CF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B98772] transition-all duration-500"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#B98772]/40 mx-auto" />
                <p className="font-serif text-2xl text-[#2D2421]">
                  Your bag is currently empty.
                </p>
                <p className="text-xs text-[#2D2421]/70 max-w-xs mx-auto">
                  Explore Lou Lou’s curated collection of salon-tested formulas.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onOpenQuiz();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#3A2B27] rounded-xl text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E9D9CF]" />
                  TAKE HAIR MATCH QUIZ
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-start gap-4 pb-6 border-b border-[#E9D9CF] group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-[#E9D9CF]/40 border border-[#9C8173]/30 flex flex-col items-center justify-center p-1.5 text-center shrink-0 rounded-xl overflow-hidden">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    ) : (
                      <>
                        <span className="text-[9px] uppercase font-semibold text-[#B98772] tracking-wider mb-1">
                          {item.product.category}
                        </span>
                        <span className="font-serif italic text-xs text-[#2D2421] line-clamp-2">
                          {item.product.name}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg text-[#2D2421] leading-tight truncate">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[#2D2421]/40 hover:text-red-700 transition-colors p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[10px] text-[#B98772] uppercase tracking-wider mt-0.5">
                      {item.product.size}
                    </p>

                    <p className="text-xs font-semibold text-[#2D2421] mt-1">
                      ${item.product.price}.00 AUD
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="inline-flex items-center border border-[#2D2421]/30 bg-[#F6F0E9] rounded-lg">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-[#2D2421] hover:bg-[#E9D9CF]/50 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold text-[#2D2421]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-[#2D2421] hover:bg-[#E9D9CF]/50 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#2D2421]">
                        ${item.product.price * item.quantity}.00 AUD
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#E9D9CF] bg-[#F6F0E9] space-y-4">
              
              {/* Promo code form */}
              <form onSubmit={applyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="PROMO CODE (e.g. LOULOU10)"
                  className="flex-1 bg-transparent border border-[#2D2421]/30 px-3 py-2 text-xs text-[#2D2421] placeholder-[#2D2421]/40 focus:outline-none focus:border-[#B98772] uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors rounded-xl"
                >
                  APPLY
                </button>
              </form>
              {promoMessage && (
                <p className={`text-[11px] font-medium ${discount > 0 ? 'text-[#B98772]' : 'text-red-700'}`}>
                  {promoMessage}
                </p>
              )}

              {/* Subtotal & Total */}
              <div className="space-y-1.5 pt-2 border-t border-[#E9D9CF]/60">
                <div className="flex justify-between text-xs text-[#2D2421]/70">
                  <span>Subtotal</span>
                  <span>${subtotal}.00 AUD</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-xs text-[#B98772] font-medium">
                    <span>Discount ({(discount * 100).toFixed(0)}%)</span>
                    <span>-${(subtotal * discount).toFixed(2)} AUD</span>
                  </div>
                )}

                <div className="flex justify-between text-xs text-[#2D2421]/70">
                  <span>Shipping</span>
                  <span>{subtotal >= freeShippingThreshold ? 'FREE EXPRESS' : '$12.00 AUD'}</span>
                </div>

                <div className="flex justify-between text-base font-bold text-[#2D2421] pt-2 border-t border-[#2D2421]/20">
                  <span>Estimated Total</span>
                  <span>
                    ${(finalTotal + (subtotal >= freeShippingThreshold ? 0 : 12)).toFixed(2)} AUD
                  </span>
                </div>
              </div>

              {/* Mock Checkout CTA */}
              <button
                onClick={() => alert('Visual Prototype: Shopify Checkout integration ready for stage 2 backend connection!')}
                className="w-full py-4 bg-[#3A2B27] text-[#F6F0E9] rounded-xl text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4 text-[#E9D9CF]" />
              </button>

              <p className="text-[10px] text-center text-[#2D2421]/50 uppercase tracking-widest">
                TAX INCLUDED · SECURE ENCRYPTED CHECKOUT
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

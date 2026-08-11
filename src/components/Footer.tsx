import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenTrade: () => void;
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenTrade,
  onOpenQuiz,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  const handleCategoryNav = (cat: string) => {
    onSelectCategory(cat);
    const el = document.getElementById('bestsellers-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact-section" className="bg-[#3A2B27] text-[#F6F0E9] pt-20 pb-12 border-t border-[#B98772]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Newsletter + Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#B98772]/20">
          
          {/* Brand & Newsletter (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-serif text-3xl tracking-[0.18em] font-semibold text-[#F6F0E9] uppercase block">
                HAIR BY LOU LOU
              </span>
              <span className="text-[10px] tracking-[0.3em] text-[#9C8173] uppercase font-sans font-medium block mt-1">
                PROFESSIONAL HAIRCARE & SALON BOUTIQUE
              </span>
            </div>

            <p className="text-xs text-[#E9D9CF]/80 leading-relaxed font-normal max-w-sm">
              Subscribe to <strong className="text-[#F6F0E9]">The Hair Edit</strong> for professional styling guides, scalp care rituals, and early access to formula releases.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleNewsletter} className="space-y-2 max-w-md">
              <div className="flex items-center border border-[#B98772]/50 bg-[#3A2B27] focus-within:border-[#9C8173] transition-colors rounded-xl overflow-hidden">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent px-4 py-3 text-xs text-[#F6F0E9] placeholder-[#E9D9CF]/40 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#9C8173] text-[#2D2421] text-xs font-semibold tracking-wider uppercase hover:bg-[#F6F0E9] transition-colors flex items-center justify-center gap-1 shrink-0"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4 text-[#2D2421]" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#2D2421]" />
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#9C8173] font-medium tracking-wide">
                  ✓ Welcome to The Hair Edit. Thank you for subscribing.
                </p>
              )}
            </form>
          </div>

          {/* Nav Links (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Group 1: SHOP */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#9C8173] uppercase">
                SHOP
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E9D9CF]/80 font-normal">
                <li>
                  <button onClick={() => handleCategoryNav('All')} className="hover:text-[#F6F0E9] transition-colors">
                    All Haircare
                  </button>
                </li>
                <li>
                  <button onClick={() => handleCategoryNav('Shampoo')} className="hover:text-[#F6F0E9] transition-colors">
                    Shampoo
                  </button>
                </li>
                <li>
                  <button onClick={() => handleCategoryNav('Conditioner')} className="hover:text-[#F6F0E9] transition-colors">
                    Conditioner
                  </button>
                </li>
                <li>
                  <button onClick={() => handleCategoryNav('Treatments')} className="hover:text-[#F6F0E9] transition-colors">
                    Treatments & Masks
                  </button>
                </li>
                <li>
                  <button onClick={() => handleCategoryNav('Styling')} className="hover:text-[#F6F0E9] transition-colors">
                    Styling & Defense
                  </button>
                </li>
                <li>
                  <button onClick={() => handleCategoryNav('Scalp Care')} className="hover:text-[#F6F0E9] transition-colors">
                    Scalp Care
                  </button>
                </li>
              </ul>
            </div>

            {/* Group 2: ABOUT */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#9C8173] uppercase">
                BOUTIQUE
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E9D9CF]/80 font-normal">
                <li>
                  <a href="#about-section" className="hover:text-[#F6F0E9] transition-colors">
                    Our Philosophy
                  </a>
                </li>
                <li>
                  <button onClick={onOpenQuiz} className="hover:text-[#F6F0E9] transition-colors text-left">
                    Hair Match Quiz
                  </button>
                </li>
                <li>
                  <a href="#bestsellers-section" className="hover:text-[#F6F0E9] transition-colors">
                    Lou Lou's Picks
                  </a>
                </li>
                <li>
                  <a href="#contact-section" className="hover:text-[#F6F0E9] transition-colors">
                    Salon Location
                  </a>
                </li>
              </ul>
            </div>

            {/* Group 3: TRADE */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#9C8173] uppercase">
                TRADE
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E9D9CF]/80 font-normal">
                <li>
                  <button onClick={onOpenTrade} className="hover:text-[#F6F0E9] transition-colors text-left font-medium">
                    Trade Portal (PRO)
                  </button>
                </li>
                <li>
                  <button onClick={onOpenTrade} className="hover:text-[#F6F0E9] transition-colors text-left">
                    Apply for Account
                  </button>
                </li>
                <li>
                  <button onClick={onOpenTrade} className="hover:text-[#F6F0E9] transition-colors text-left">
                    Wholesale Backbar
                  </button>
                </li>
              </ul>
            </div>

            {/* Group 4: HELP & LEGAL */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#9C8173] uppercase">
                HELP & INFO
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E9D9CF]/80 font-normal">
                <li><a href="#" className="hover:text-[#F6F0E9] transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-[#F6F0E9] transition-colors">Track Your Order</a></li>
                <li><a href="#" className="hover:text-[#F6F0E9] transition-colors">Frequently Asked Questions</a></li>
                <li><a href="#" className="hover:text-[#F6F0E9] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#F6F0E9] transition-colors">Terms of Service</a></li>
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-[#E9D9CF]/60 tracking-wider">
          <p>© 2026 HAIR BY LOU LOU. ALL RIGHTS RESERVED. AUSTRALIA-WIDE BOUTIQUE & SALON.</p>
          <div className="flex items-center gap-4 uppercase">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>AMEX</span>
            <span>AFTERPAY</span>
            <span>APPLE PAY</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

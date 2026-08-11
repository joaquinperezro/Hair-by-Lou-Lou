import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, ChevronDown, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenTrade: () => void;
  onOpenQuiz: () => void;
  cartCount: number;
  onSelectCategory?: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCart,
  onOpenSearch,
  onOpenTrade,
  onOpenQuiz,
  cartCount,
  onSelectCategory,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavCategory = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    setShopDropdownOpen(false);
    setMobileMenuOpen(false);
    // Smooth scroll to products section
    const el = document.getElementById('bestsellers-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F6F0E9]/95 backdrop-blur-md shadow-sm border-b border-[#E9D9CF]'
            : 'bg-[#F6F0E9] border-b border-[#E9D9CF]/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 text-[#2D2421] hover:text-[#B98772] transition-colors focus:outline-none flex items-center gap-1.5 text-xs tracking-widest font-medium uppercase"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
              <span className="sr-only">MENU</span>
            </button>
          </div>

          {/* Left Zone (Desktop Wordmark) */}
          <div className="flex-1 hidden md:flex items-center">
            <a
              href="#"
              className="group inline-flex flex-col focus:outline-none"
            >
              <span className="font-serif text-2xl lg:text-3xl tracking-[0.18em] font-semibold text-[#2D2421] uppercase group-hover:text-[#B98772] transition-colors">
                HAIR BY LOU LOU
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#B98772] uppercase font-sans font-medium -mt-1 opacity-80">
                SALON & BOUTIQUE
              </span>
            </a>
          </div>

          {/* Mobile Center Wordmark */}
          <div className="md:hidden text-center flex-1">
            <a href="#" className="inline-block">
              <span className="font-serif text-xl tracking-[0.16em] font-semibold text-[#2D2421] uppercase">
                HAIR BY LOU LOU
              </span>
            </a>
          </div>

          {/* Center Zone (Desktop Navigation Links) */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {/* Shop with Dropdown */}
            <div
              className="relative py-4"
              onMouseEnter={() => setShopDropdownOpen(true)}
              onMouseLeave={() => setShopDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavCategory('All')}
                className="text-xs font-medium tracking-[0.2em] text-[#2D2421] hover:text-[#B98772] transition-colors flex items-center gap-1 uppercase"
              >
                SHOP
                <ChevronDown className={`w-3.5 h-3.5 stroke-[1.25] transition-transform duration-200 ${shopDropdownOpen ? 'rotate-180 text-[#B98772]' : ''}`} />
              </button>

              {/* Mega Dropdown */}
              {shopDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-72 bg-[#F6F0E9] border border-[#E9D9CF] shadow-xl py-4 rounded-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 pb-2 mb-2 border-b border-[#E9D9CF]/60 text-[10px] tracking-[0.2em] uppercase font-semibold text-[#B98772]">
                    Browse Collection
                  </div>
                  <button
                    onClick={() => handleNavCategory('All')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] font-medium transition-colors flex items-center justify-between"
                  >
                    <span>All Haircare</span>
                    <span className="text-[10px] text-[#B98772] opacity-70">8 Items</span>
                  </button>
                  <button
                    onClick={() => handleNavCategory('Shampoo')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] transition-colors"
                  >
                    Shampoo
                  </button>
                  <button
                    onClick={() => handleNavCategory('Conditioner')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] transition-colors"
                  >
                    Conditioner
                  </button>
                  <button
                    onClick={() => handleNavCategory('Treatments')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] transition-colors"
                  >
                    Treatments & Masks
                  </button>
                  <button
                    onClick={() => handleNavCategory('Styling')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] transition-colors"
                  >
                    Styling & Heat Defense
                  </button>
                  <button
                    onClick={() => handleNavCategory('Scalp Care')}
                    className="w-full text-left px-5 py-2 text-xs text-[#2D2421] hover:bg-[#E9D9CF]/40 hover:text-[#B98772] transition-colors"
                  >
                    Scalp Rituals
                  </button>
                  <div className="mt-3 pt-3 border-t border-[#E9D9CF]/60 px-5">
                    <button
                      onClick={onOpenQuiz}
                      className="w-full py-2 bg-[#3A2B27] text-[#F6F0E9] text-[10px] rounded-xl font-medium tracking-[0.18em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-[#E9D9CF]" />
                      Hair Match Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#about-section"
              className="text-xs font-medium tracking-[0.2em] text-[#2D2421] hover:text-[#B98772] transition-colors uppercase"
            >
              ABOUT
            </a>

            <button
              onClick={onOpenTrade}
              className="text-xs font-medium tracking-[0.2em] text-[#2D2421] hover:text-[#B98772] transition-colors uppercase"
            >
              TRADE PRO
            </button>

            <a
              href="#contact-section"
              className="text-xs font-medium tracking-[0.2em] text-[#2D2421] hover:text-[#B98772] transition-colors uppercase"
            >
              CONTACT
            </a>
          </nav>

          {/* Right Zone (Icons / Actions) */}
          <div className="flex-1 flex items-center justify-end gap-5 lg:gap-7">
            <button
              onClick={onOpenSearch}
              className="text-[#2D2421] hover:text-[#B98772] transition-colors focus:outline-none hidden md:flex items-center"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[1.25]" />
            </button>

            <button
              onClick={onOpenTrade}
              className="text-[#2D2421] hover:text-[#B98772] transition-colors focus:outline-none hidden md:flex items-center"
              aria-label="Account"
            >
              <User className="w-5 h-5 stroke-[1.25]" />
            </button>

            <button
              onClick={onOpenCart}
              className="text-[#2D2421] hover:text-[#B98772] transition-colors focus:outline-none flex items-center relative"
              aria-label="Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.25]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#3A2B27] text-[#F6F0E9] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#3A2B27]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sliding Panel */}
          <div className="relative ml-0 w-full max-w-xs bg-[#F6F0E9] h-full shadow-2xl rounded-r-3xl flex flex-col justify-between p-6 overflow-y-auto border-r border-[#E9D9CF]">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E9D9CF]">
                <div>
                  <span className="font-serif text-xl tracking-[0.18em] font-semibold text-[#2D2421] uppercase block">
                    HAIR BY LOU LOU
                  </span>
                  <span className="text-[8px] tracking-[0.25em] text-[#B98772] uppercase font-sans">
                    SALON & BOUTIQUE
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#2D2421] hover:text-[#B98772]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-8 space-y-6">
                <div>
                  <div className="text-[10px] tracking-[0.25em] font-semibold text-[#B98772] uppercase mb-3">
                    Categories
                  </div>
                  <div className="space-y-3 pl-2 border-l border-[#9C8173]/40">
                    <button
                      onClick={() => handleNavCategory('All')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase font-medium"
                    >
                      All Haircare
                    </button>
                    <button
                      onClick={() => handleNavCategory('Shampoo')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase"
                    >
                      Shampoo
                    </button>
                    <button
                      onClick={() => handleNavCategory('Conditioner')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase"
                    >
                      Conditioner
                    </button>
                    <button
                      onClick={() => handleNavCategory('Treatments')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase"
                    >
                      Treatments & Masks
                    </button>
                    <button
                      onClick={() => handleNavCategory('Styling')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase"
                    >
                      Styling & Heat Defense
                    </button>
                    <button
                      onClick={() => handleNavCategory('Scalp Care')}
                      className="block text-sm text-[#2D2421] hover:text-[#B98772] uppercase"
                    >
                      Scalp Care
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9D9CF] space-y-4">
                  <a
                    href="#about-section"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium tracking-[0.18em] text-[#2D2421] hover:text-[#B98772] uppercase"
                  >
                    ABOUT THE SALON
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenTrade();
                    }}
                    className="block text-sm font-medium tracking-[0.18em] text-[#2D2421] hover:text-[#B98772] uppercase text-left w-full"
                  >
                    TRADE ACCESS (PRO)
                  </button>
                  <a
                    href="#contact-section"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-medium tracking-[0.18em] text-[#2D2421] hover:text-[#B98772] uppercase"
                  >
                    CONTACT & LOCATION
                  </a>
                </div>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E9D9CF]">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuiz();
                }}
                className="w-full py-3 bg-[#3A2B27] text-[#F6F0E9] text-xs tracking-[0.2em] font-medium uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 rounded-xl"
              >
                <Sparkles className="w-4 h-4 text-[#E9D9CF]" />
                Personalized Hair Match
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { BestsellersSection } from './components/BestsellersSection';
import { BrandStorySection } from './components/BrandStorySection';
import { LouLousPickSection } from './components/LouLousPickSection';
import { WhyLouLouSection } from './components/WhyLouLouSection';
import { TradeSection } from './components/TradeSection';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramSection } from './components/InstagramSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TradeModal } from './components/TradeModal';
import { HairConsultationModal } from './components/HairConsultationModal';
import { Toast } from './components/Toast';

import { PRODUCTS } from './data/mockData';
import { Product, CartItem } from './types';

export function App() {
  // Cart state initialized with 1 default luxury product for rich immediate UI demonstration
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[4], quantity: 1 } // Reconstructive Moisture Repair Treatment
  ]);

  // Modal / Drawer visibility state
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tradeOpen, setTradeOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Selected Category filter
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    setToastMessage(`${product.name} added to your bag`);
    setToastVisible(true);
  };

  const handleUpdateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToBestsellers = () => {
    const el = document.getElementById('bestsellers-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F0E9] text-[#2D2421] flex flex-col font-sans selection:bg-[#E9D9CF] selection:text-[#2D2421]">
      
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Header */}
      <Header
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTrade={() => setTradeOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        cartCount={cartCount}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* 3. Hero */}
        <Hero
          onShopClick={scrollToBestsellers}
          onBestsellersClick={scrollToBestsellers}
          onQuizClick={() => setQuizOpen(true)}
        />

        {/* 4. Trust / Value Strip */}
        <TrustStrip />

        {/* 5. Bestsellers / The Products We Love */}
        <BestsellersSection
          products={PRODUCTS}
          onQuickAdd={(p) => handleAddToCart(p, 1)}
          onQuickView={(p) => setQuickViewProduct(p)}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenAllProducts={() => {
            setSelectedCategory('All');
            scrollToBestsellers();
          }}
        />

        {/* 7. Salon Expertise / Brand Story */}
        <BrandStorySection
          onQuizClick={() => setQuizOpen(true)}
        />

        {/* 8. Lou Lou's Pick */}
        <LouLousPickSection
          onQuickAdd={(p) => handleAddToCart(p, 1)}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 9. Why Hair by Lou Lou? */}
        <WhyLouLouSection />

        {/* 10. Trade Section */}
        <TradeSection
          onOpenTradeModal={() => setTradeOpen(true)}
        />

        {/* 11. Reviews */}
        <ReviewsSection />

        {/* 13. Instagram */}
        <InstagramSection />

        {/* 14. Final CTA */}
        <FinalCTA
          onShopAllClick={scrollToBestsellers}
          onQuizClick={() => setQuizOpen(true)}
        />

      </main>

      {/* 15. Footer */}
      <Footer
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onOpenTrade={() => setTradeOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* Slide-over Shopping Bag Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onOpenQuiz={() => {
          setCartOpen(false);
          setQuizOpen(true);
        }}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onQuickView={(p) => setQuickViewProduct(p)}
        onQuickAdd={(p) => handleAddToCart(p, 1)}
      />

      {/* Product Quick View Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty) => handleAddToCart(p, qty)}
      />

      {/* Trade Application Modal */}
      <TradeModal
        isOpen={tradeOpen}
        onClose={() => setTradeOpen(false)}
      />

      {/* Hair Match Quiz / Consultation Modal */}
      <HairConsultationModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onQuickAdd={(p) => handleAddToCart(p, 1)}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
        onViewBag={() => {
          setToastVisible(false);
          setCartOpen(true);
        }}
      />

    </div>
  );
}

export default App;

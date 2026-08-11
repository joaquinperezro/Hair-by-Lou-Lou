import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface HairConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const HairConsultationModal: React.FC<HairConsultationModalProps> = ({
  isOpen,
  onClose,
  onQuickAdd,
  onQuickView,
}) => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [texture, setTexture] = useState('');
  const [colour, setColour] = useState('');

  if (!isOpen) return null;

  const resetQuiz = () => {
    setStep(1);
    setGoal('');
    setTexture('');
    setColour('');
  };

  // Determine recommendations based on answers
  const getRecommendations = (): Product[] => {
    if (goal === 'damage') {
      return PRODUCTS.filter((p) => p.id === 'prod-5' || p.id === 'prod-1' || p.id === 'prod-4');
    }
    if (goal === 'scalp') {
      return PRODUCTS.filter((p) => p.id === 'prod-3' || p.id === 'prod-8' || p.id === 'prod-2');
    }
    if (goal === 'hydration') {
      return PRODUCTS.filter((p) => p.id === 'prod-2' || p.id === 'prod-6' || p.id === 'prod-1');
    }
    return PRODUCTS.filter((p) => p.id === 'prod-4' || p.id === 'prod-7' || p.id === 'prod-5');
  };

  const recommendations = getRecommendations();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2B27]/70 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden rounded-[24px] animate-in zoom-in-95 duration-200 my-auto">
        
        {/* Header */}
        <div className="bg-[#3A2B27] text-[#F6F0E9] p-6 border-b border-[#B98772]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#9C8173]" />
            <div>
              <h2 className="font-serif text-2xl font-normal uppercase text-[#F6F0E9]">
                LOU LOU’S HAIR MATCH
              </h2>
              <p className="text-[10px] text-[#9C8173] uppercase tracking-widest font-sans">
                PERSONALIZED SALON CONSULTATION
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#F6F0E9]/70 hover:text-[#F6F0E9] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {step <= 3 && (
            <div className="mb-6">
              <div className="flex items-center justify-between text-[10px] uppercase font-semibold tracking-widest text-[#B98772] mb-2">
                <span>STEP {step} OF 3</span>
                <span>{step === 1 ? 'HAIR GOAL' : step === 2 ? 'TEXTURE' : 'COLOUR CARE'}</span>
              </div>
              <div className="w-full h-1 bg-[#E9D9CF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B98772] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-[#2D2421]">
                What is your primary hair concern or goal?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'damage', title: 'Repair Damaged / Bleached Hair', desc: 'Bond reconstruction & fiber strengthening' },
                  { id: 'hydration', title: 'Deep Moisture & Frizz Taming', desc: 'Smoothing dryness without weighing hair down' },
                  { id: 'scalp', title: 'Scalp Care & Growth Rituals', desc: 'Exfoliation, soothing dryness & root stimulation' },
                  { id: 'styling', title: 'Heat Protection & Crown Lift', desc: '230°C thermal defense & weightless texture' },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setGoal(option.id);
                      setStep(2);
                    }}
                    className={`p-4 text-left border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-all rounded-2xl ${
                      goal === option.id ? 'border-[#2D2421] bg-[#E9D9CF]/40' : ''
                    }`}
                  >
                    <span className="font-serif text-lg text-[#2D2421] block">
                      {option.title}
                    </span>
                    <span className="text-xs text-[#2D2421]/70 mt-1 block">
                      {option.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-[#2D2421]">
                How would you describe your hair texture?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'fine', title: 'Fine & Flat', desc: 'Needs lightweight volume & zero heavy oils' },
                  { id: 'medium', title: 'Medium / Normal', desc: 'Balanced hydration & daily fiber protection' },
                  { id: 'thick', title: 'Thick & Coarse', desc: 'Requires deep lipid rich conditioning' },
                  { id: 'curly', title: 'Wavy, Curly or Coily', desc: 'Needs cuticle sealing & frizz resistance' },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setTexture(option.id);
                      setStep(3);
                    }}
                    className={`p-4 text-left border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-all rounded-2xl ${
                      texture === option.id ? 'border-[#2D2421] bg-[#E9D9CF]/40' : ''
                    }`}
                  >
                    <span className="font-serif text-lg text-[#2D2421] block">
                      {option.title}
                    </span>
                    <span className="text-xs text-[#2D2421]/70 mt-1 block">
                      {option.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-[#2D2421]">
                Is your hair color-treated or bleached?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'bleached', title: 'Bleached / Highlighted / Balayage', desc: 'Requires anti-brass & bond rebuilding' },
                  { id: 'coloured', title: 'Single Process / Permanent Tint', desc: 'Sulfate-free protection against fading' },
                  { id: 'natural', title: 'Natural / Unprocessed', desc: 'Focus on natural shine & scalp health' },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setColour(option.id);
                      setStep(4);
                    }}
                    className={`p-4 text-left border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-all rounded-2xl ${
                      colour === option.id ? 'border-[#2D2421] bg-[#E9D9CF]/40' : ''
                    }`}
                  >
                    <span className="font-serif text-lg text-[#2D2421] block">
                      {option.title}
                    </span>
                    <span className="text-xs text-[#2D2421]/70 mt-1 block">
                      {option.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-[#E9D9CF]/40 p-4 border border-[#9C8173]/40 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#B98772] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-lg text-[#2D2421]">
                    Lou Lou’s Personal Prescription
                  </h4>
                  <p className="text-xs text-[#2D2421]/80 mt-0.5 font-normal leading-relaxed">
                    Based on your focus on <strong className="text-[#2D2421]">{goal}</strong> and your <strong className="text-[#2D2421]">{texture}</strong> texture, here are the 3 salon formulas Lou Lou recommends:
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {recommendations.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between p-4 border border-[#E9D9CF] bg-[#F6F0E9] hover:border-[#B98772] transition-colors rounded-2xl"
                  >
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        onClose();
                        onQuickView(prod);
                      }}
                    >
                      <span className="text-[9px] uppercase font-semibold text-[#B98772] tracking-wider block">
                        {prod.category} · {prod.size}
                      </span>
                      <h4 className="font-serif text-lg text-[#2D2421]">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-[#2D2421]/70 line-clamp-1">
                        {prod.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-4">
                      <span className="text-sm font-semibold text-[#2D2421]">
                        ${prod.price}.00
                      </span>
                      <button
                        onClick={() => onQuickAdd(prod)}
                        className="px-3.5 py-2 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors flex items-center gap-1 rounded-lg"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        ADD
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E9D9CF] flex items-center justify-between">
                <button
                  onClick={resetQuiz}
                  className="text-xs font-semibold tracking-wider text-[#2D2421]/60 hover:text-[#2D2421] uppercase flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  RETAKE QUIZ
                </button>

                <button
                  onClick={() => {
                    recommendations.forEach((r) => onQuickAdd(r));
                    onClose();
                  }}
                  className="px-6 py-3 bg-[#B98772] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#3A2B27] transition-colors flex items-center gap-2 rounded-xl"
                >
                  <Check className="w-4 h-4" />
                  ADD ALL 3 TO BAG
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { ArrowRight, ShieldCheck, FileCheck, ShoppingBag } from 'lucide-react';

interface TradeSectionProps {
  onOpenTradeModal: () => void;
}

export const TradeSection: React.FC<TradeSectionProps> = ({ onOpenTradeModal }) => {
  const steps = [
    {
      step: '01',
      title: 'APPLY',
      desc: 'Submit your trade application with salon credentials, ABN or qualification proof.',
      icon: FileCheck,
    },
    {
      step: '02',
      title: 'APPROVED',
      desc: 'Our trade team verifies your credentials within 24 business hours.',
      icon: ShieldCheck,
    },
    {
      step: '03',
      title: 'SHOP',
      desc: 'Unlock wholesale station pricing, bulk backbar orders, and trade support.',
      icon: ShoppingBag,
    },
  ];

  return (
    <section className="py-24 bg-[#F6F0E9] border-b border-[#E9D9CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#3A2B27] text-[#F6F0E9] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-[#B98772]/30 shadow-2xl rounded-[30px] lg:rounded-[40px]">
          
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#B98772]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Overview */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#B98772]/20 border border-[#B98772]/40 rounded-full">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#9C8173] uppercase">
                  SALON & STYLISTS
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F6F0E9] leading-tight">
                FOR HAIR <br />
                <span className="italic font-light text-[#9C8173]">PROFESSIONALS.</span>
              </h2>

              <p className="text-sm text-[#E9D9CF]/80 leading-relaxed font-normal">
                Are you a qualified hairstylist, salon owner, or freelance colourist? Access exclusive trade pricing, station backbar sizing, and direct professional support.
              </p>

              <button
                onClick={onOpenTradeModal}
                className="px-8 py-4 bg-[#9C8173] rounded-xl text-[#2D2421] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#F6F0E9] transition-all duration-300 shadow-md flex items-center justify-center gap-3"
              >
                <span>APPLY FOR TRADE</span>
                <ArrowRight className="w-4 h-4 text-[#2D2421]" />
              </button>
            </div>

            {/* Right 3-Step Process Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {steps.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="p-6 bg-[#3A2B27] border border-[#B98772]/30 rounded-2xl flex flex-col justify-between hover:border-[#9C8173] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-serif text-2xl text-[#9C8173] font-light">
                          {item.step}
                        </span>
                        <Icon className="w-5 h-5 text-[#B98772]" />
                      </div>
                      <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F6F0E9] uppercase mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#E9D9CF]/70 font-normal leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#B98772]/20 text-[9px] text-[#B98772] tracking-widest uppercase">
                      STEP {item.step}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

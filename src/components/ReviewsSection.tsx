import React from 'react';
import { Star, CheckCircle2, MessageSquareQuote } from 'lucide-react';
import { REVIEWS } from '../data/mockData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#F6F0E9] border-b border-[#E9D9CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9D9CF]/50 border border-[#9C8173]/30 mb-3 rounded-full">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#B98772]" />
            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#2D2421] uppercase">
              CLIENT TESTIMONIALS
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2421]">
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="text-sm text-[#2D2421]/70 mt-2 font-normal">
            Real feedback from our salon chair clients and boutique community.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#F6F0E9] border border-[#E9D9CF] p-8 flex flex-col justify-between shadow-xs hover:border-[#B98772]/50 transition-colors rounded-3xl"
            >
              <div>
                {/* Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-[#B98772]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-[#B98772]" />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#B98772] uppercase bg-[#E9D9CF]/40 px-2 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      VERIFIED CLIENT
                    </span>
                  )}
                </div>

                {/* Review Title */}
                <h3 className="font-serif text-xl text-[#2D2421] font-normal mb-2">
                  “{rev.title}”
                </h3>

                {/* Comment */}
                <p className="text-xs text-[#2D2421]/80 leading-relaxed font-normal mb-6">
                  {rev.comment}
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#E9D9CF] space-y-1">
                <p className="text-xs font-semibold text-[#2D2421] tracking-wide">
                  {rev.author}
                </p>
                <p className="text-[10px] text-[#B98772] uppercase tracking-wider">
                  Hair: {rev.hairType}
                </p>
                <p className="text-[10px] text-[#2D2421]/50 uppercase tracking-widest pt-1">
                  Re: {rev.productName}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

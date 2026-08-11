import React from 'react';
import { Instagram } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

export const InstagramSection: React.FC = () => {
  const posts = [
    { label: 'SALON STATION TRANSFORMATIONS', cat: 'STYLING' },
    { label: 'TEXTURE & GLOSS DETAILS', cat: 'FORMULA' },
    { label: 'CLIENT CONSULTATION MOMENTS', cat: 'BOUTIQUE' },
    { label: 'BEHIND THE CHAIR RITUALS', cat: 'SALON' },
    { label: 'PRODUCT TEXTURE STUDY', cat: 'CARE' },
  ];

  return (
    <section className="py-20 bg-[#F6F0E9] border-b border-[#E9D9CF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#2D2421] text-xs font-semibold tracking-[0.25em] uppercase mb-2">
            <Instagram className="w-4 h-4 text-[#B98772]" />
            INSTAGRAM GALLERY
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2D2421]">
            FOLLOW ALONG
          </h2>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-xs font-semibold tracking-[0.2em] text-[#B98772] uppercase hover:underline"
          >
            @HAIRBYLOULOU →
          </a>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden border border-[#E9D9CF] bg-[#F6F0E9] shadow-xs cursor-pointer hover:border-[#B98772] transition-colors rounded-2xl"
            >
              <ImagePlaceholder
                label={post.label}
                category={post.cat}
                aspectRatio="square"
                variant={idx % 2 === 0 ? 'blush' : 'cream'}
                iconType="hair"
              />
              <div className="absolute inset-0 bg-[#3A2B27]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                <span className="text-[10px] font-semibold text-[#F6F0E9] tracking-[0.2em] uppercase">
                  VIEW ON INSTAGRAM
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

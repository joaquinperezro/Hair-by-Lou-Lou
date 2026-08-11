import os
import re

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    new_content = content
    
    # Header dropdown
    if "Header" in filepath:
        new_content = new_content.replace('w-72 bg-[#F6F0E9] border border-[#E9D9CF] shadow-xl py-4 rounded-none z-50', 'w-72 bg-[#F6F0E9] border border-[#E9D9CF] shadow-xl py-4 rounded-2xl z-50')
        new_content = new_content.replace('bg-[#3A2B27] text-[#F6F0E9] text-[10px]', 'bg-[#3A2B27] text-[#F6F0E9] text-[10px] rounded-xl')
        # Cart drawer
        new_content = new_content.replace('max-w-xs bg-[#F6F0E9] h-full shadow-2xl', 'max-w-xs bg-[#F6F0E9] h-full shadow-2xl rounded-l-3xl')

    # CartDrawer
    if "CartDrawer" in filepath:
        new_content = new_content.replace('bg-[#F6F0E9] h-full shadow-2xl border-l', 'bg-[#F6F0E9] h-full shadow-2xl border-l rounded-l-3xl')
        new_content = new_content.replace('group cursor-pointer flex gap-4', 'group cursor-pointer flex gap-4 rounded-2xl')
        new_content = new_content.replace('w-20 h-24 bg-[#E9D9CF]/30 overflow-hidden shrink-0 relative', 'w-20 h-24 bg-[#E9D9CF]/30 rounded-xl overflow-hidden shrink-0 relative')
        new_content = new_content.replace('w-full py-4 bg-[#3A2B27] text-[#F6F0E9]', 'w-full py-4 bg-[#3A2B27] text-[#F6F0E9] rounded-xl')
        new_content = new_content.replace('inline-flex items-center gap-2 px-6 py-3 bg-[#3A2B27]', 'inline-flex items-center gap-2 px-6 py-3 bg-[#3A2B27] rounded-xl')
        new_content = new_content.replace('px-4 py-2 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors', 'px-4 py-2 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors rounded-xl')

    # BestsellersSection
    if "Bestsellers" in filepath:
        new_content = new_content.replace('group cursor-pointer block', 'group cursor-pointer block rounded-3xl')
        new_content = new_content.replace('relative aspect-[4/5] bg-[#E9D9CF]/30 overflow-hidden mb-6', 'relative aspect-[4/5] bg-[#E9D9CF]/30 overflow-hidden mb-6 rounded-3xl')
        new_content = new_content.replace('px-2.5 py-1 z-10', 'px-2.5 py-1 z-10 rounded-br-2xl rounded-tl-3xl')
        new_content = new_content.replace('inline-flex items-center gap-3 px-8 py-4 border border-[#2D2421]', 'inline-flex items-center gap-3 px-8 py-4 border border-[#2D2421] rounded-xl')

    # LouLousPick
    if "LouLousPick" in filepath:
        new_content = new_content.replace('relative lg:absolute lg:inset-0 h-[400px] lg:h-full bg-[#E9D9CF]/40 overflow-hidden', 'relative lg:absolute lg:inset-0 h-[400px] lg:h-full bg-[#E9D9CF]/40 overflow-hidden rounded-3xl lg:rounded-[40px]')
        new_content = new_content.replace('px-6 py-3.5 border border-[#2D2421]', 'px-6 py-3.5 border border-[#2D2421] rounded-xl')
        new_content = new_content.replace('px-8 py-3.5 bg-[#3A2B27]', 'px-8 py-3.5 bg-[#3A2B27] rounded-xl')

    # CategorySection
    if "Category" in filepath:
        new_content = new_content.replace('group cursor-pointer relative border border-[#B98772]/30 p-6 bg-[#3A2B27]', 'group cursor-pointer relative border border-[#B98772]/30 p-6 bg-[#3A2B27] rounded-3xl')
        new_content = new_content.replace('group cursor-pointer border border-[#B98772]/30 p-6 bg-[#3A2B27]', 'group cursor-pointer border border-[#B98772]/30 p-6 bg-[#3A2B27] rounded-3xl')

    # WhyLouLou
    if "WhyLouLou" in filepath:
        new_content = new_content.replace('p-8 border border-[#B98772]/30 bg-[#3A2B27]', 'p-8 border border-[#B98772]/30 bg-[#3A2B27] rounded-3xl')
        
    # BrandStory
    if "BrandStory" in filepath:
        new_content = new_content.replace('relative h-[500px] lg:h-full bg-[#E9D9CF]/40 overflow-hidden', 'relative h-[500px] lg:h-full bg-[#E9D9CF]/40 overflow-hidden rounded-[30px] lg:rounded-[40px]')
        new_content = new_content.replace('inline-flex items-center gap-3 px-8 py-4 bg-[#3A2B27]', 'inline-flex items-center gap-3 px-8 py-4 bg-[#3A2B27] rounded-xl')

    # TradeSection
    if "TradeSection" in filepath:
        new_content = new_content.replace('bg-[#3A2B27] text-[#F6F0E9] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-[#B98772]/30 shadow-2xl', 'bg-[#3A2B27] text-[#F6F0E9] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-[#B98772]/30 shadow-2xl rounded-[30px] lg:rounded-[40px]')
        new_content = new_content.replace('p-6 bg-[#3A2B27] border border-[#B98772]/30', 'p-6 bg-[#3A2B27] border border-[#B98772]/30 rounded-2xl')
        new_content = new_content.replace('px-8 py-4 bg-[#9C8173]', 'px-8 py-4 bg-[#9C8173] rounded-xl')

    # FinalCTA
    if "FinalCTA" in filepath:
        new_content = new_content.replace('px-10 py-4 bg-[#9C8173]', 'px-10 py-4 bg-[#9C8173] rounded-xl')

    # HairEditSection
    if "HairEditSection" in filepath:
        new_content = new_content.replace('border border-[#B98772]/30 bg-[#3A2B27] p-6', 'border border-[#B98772]/30 bg-[#3A2B27] p-6 rounded-3xl')
        new_content = new_content.replace('w-full aspect-[4/3] bg-[#E9D9CF]/20 overflow-hidden mb-6 relative', 'w-full aspect-[4/3] bg-[#E9D9CF]/20 overflow-hidden mb-6 relative rounded-2xl')

    # ReviewsSection
    if "Reviews" in filepath:
        new_content = new_content.replace('p-8 border border-[#B98772]/20 bg-[#F6F0E9]', 'p-8 border border-[#B98772]/20 bg-[#F6F0E9] rounded-3xl')

    # InstagramSection
    if "Instagram" in filepath:
        new_content = new_content.replace('relative aspect-square bg-[#E9D9CF]/30 overflow-hidden group cursor-pointer', 'relative aspect-square bg-[#E9D9CF]/30 overflow-hidden group cursor-pointer rounded-2xl')

    # Footer
    if "Footer" in filepath:
        new_content = new_content.replace('flex items-center border border-[#B98772]/50 bg-[#3A2B27] focus-within:border-[#9C8173] transition-colors', 'flex items-center border border-[#B98772]/50 bg-[#3A2B27] focus-within:border-[#9C8173] transition-colors rounded-xl overflow-hidden')

    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            process_file(os.path.join(root, file))


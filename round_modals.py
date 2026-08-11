import os

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    new_content = content
    
    # TradeModal, SearchModal, ProductDetailModal, HairConsultationModal
    new_content = new_content.replace('max-w-2xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden', 'max-w-2xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden rounded-[24px]')
    new_content = new_content.replace('max-w-4xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden', 'max-w-4xl bg-[#F6F0E9] shadow-2xl border border-[#E9D9CF] z-10 overflow-hidden rounded-[28px]')
    new_content = new_content.replace('max-w-5xl bg-[#F6F0E9] shadow-2xl overflow-hidden', 'max-w-5xl bg-[#F6F0E9] shadow-2xl overflow-hidden rounded-[30px]')

    # Inputs in TradeModal
    new_content = new_content.replace('px-3.5 py-2.5 text-xs text-[#2D2421]', 'px-3.5 py-2.5 text-xs text-[#2D2421] rounded-lg')
    
    # TradeModal CTA
    new_content = new_content.replace('px-8 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772]', 'px-8 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] rounded-xl')
    
    # Modal sticky footer buttons
    new_content = new_content.replace('w-full py-4 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors shadow-md', 'w-full py-4 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors shadow-md rounded-xl')
    new_content = new_content.replace('px-6 py-3 bg-[#B98772] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#3A2B27] transition-colors flex items-center gap-2', 'px-6 py-3 bg-[#B98772] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#3A2B27] transition-colors flex items-center gap-2 rounded-xl')
    new_content = new_content.replace('flex-1 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 shadow-md', 'flex-1 py-3.5 bg-[#3A2B27] text-[#F6F0E9] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 shadow-md rounded-xl')

    # HairConsultation options
    new_content = new_content.replace('p-4 text-left border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-all', 'p-4 text-left border border-[#E9D9CF] hover:border-[#B98772] bg-[#F6F0E9] transition-all rounded-2xl')
    new_content = new_content.replace('flex items-center justify-between p-4 border border-[#E9D9CF] bg-[#F6F0E9] hover:border-[#B98772] transition-colors', 'flex items-center justify-between p-4 border border-[#E9D9CF] bg-[#F6F0E9] hover:border-[#B98772] transition-colors rounded-2xl')
    
    # Toast
    new_content = new_content.replace('bg-[#3A2B27] text-[#F6F0E9] px-5 py-4 border border-[#B98772] shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5 fade-in duration-300 max-w-sm', 'bg-[#3A2B27] text-[#F6F0E9] px-5 py-4 border border-[#B98772] shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5 fade-in duration-300 max-w-sm rounded-2xl')

    # CartDrawer inner pieces
    new_content = new_content.replace('w-full py-3 bg-[#3A2B27] text-[#F6F0E9] text-xs tracking-[0.2em] font-medium uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2', 'w-full py-3 bg-[#3A2B27] text-[#F6F0E9] text-xs tracking-[0.2em] font-medium uppercase hover:bg-[#B98772] transition-colors flex items-center justify-center gap-2 rounded-xl')
    
    # Product Quantity selector
    new_content = new_content.replace('flex items-center border border-[#2D2421]/30 bg-[#F6F0E9]', 'flex items-center border border-[#2D2421]/30 bg-[#F6F0E9] rounded-lg')
    new_content = new_content.replace('bg-[#E9D9CF]/30 p-3 border border-[#9C8173]/30 text-xs text-[#2D2421] space-y-1', 'bg-[#E9D9CF]/30 p-3 border border-[#9C8173]/30 text-xs text-[#2D2421] space-y-1 rounded-xl')
    new_content = new_content.replace('px-3.5 py-2 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors flex items-center gap-1', 'px-3.5 py-2 bg-[#3A2B27] text-[#F6F0E9] text-[10px] font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors flex items-center gap-1 rounded-lg')

    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            process_file(os.path.join(root, file))


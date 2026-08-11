import os
import re

color_map = {
    # Old to New mappings
    
    # Warm Cream
    '#F7F1EA': '#F6F0E9',
    
    # Soft Blush
    '#E8D5CE': '#E9D9CF',
    
    # Muted Terracotta
    '#AD8064': '#B98772',
    
    # Warm Taupe (replacing dusty rose)
    '#C89A91': '#9C8173',
    
    # For #30231F, we need to distinguish bg- and text- / border- contexts.
    # Actually, bg-[#30231F] -> bg-[#3A2B27]
    # text-[#30231F] -> text-[#2D2421]
    # border-[#30231F] -> border-[#2D2421]
    # fill-[#30231F] -> fill-[#2D2421]
    # stroke-[#30231F] -> stroke-[#2D2421]
    # from-[#30231F] -> from-[#3A2B27]
    # via-[#30231F] -> via-[#3A2B27]
    # to-[#30231F] -> to-[#3A2B27]
    # selection:text-[#30231F] -> selection:text-[#2D2421]
}

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    new_content = content
    
    # Handle the specific #30231F context
    new_content = re.sub(r'(bg-\[)#30231F(\])', r'\g<1>#3A2B27\g<2>', new_content)
    new_content = re.sub(r'(from-\[)#30231F(\])', r'\g<1>#3A2B27\g<2>', new_content)
    new_content = re.sub(r'(via-\[)#30231F(\])', r'\g<1>#3A2B27\g<2>', new_content)
    new_content = re.sub(r'(to-\[)#30231F(\])', r'\g<1>#3A2B27\g<2>', new_content)
    
    new_content = re.sub(r'(text-\[)#30231F(\])', r'\g<1>#2D2421\g<2>', new_content)
    new_content = re.sub(r'(border-\[)#30231F(\])', r'\g<1>#2D2421\g<2>', new_content)
    new_content = re.sub(r'(fill-\[)#30231F(\])', r'\g<1>#2D2421\g<2>', new_content)
    new_content = re.sub(r'(stroke-\[)#30231F(\])', r'\g<1>#2D2421\g<2>', new_content)
    
    # Any other #30231F (like in index.css variables)
    new_content = new_content.replace('#30231F', '#2D2421') # Default to deep text for CSS vars unless it's deep-cocoa? Let's just do it manually for CSS vars if needed.
    
    for old_color, new_color in color_map.items():
        new_content = new_content.replace(old_color, new_color)
    
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts', '.css')):
            process_file(os.path.join(root, file))


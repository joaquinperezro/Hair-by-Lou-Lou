const fs = require('fs');
const content = fs.readFileSync('src/components/BestsellersSection.tsx', 'utf8');

const newGrid = `        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.slice(0, 8).map((product) => {
            const isJustAdded = addedId === product.id;
            return (
              <div
                key={product.id}
                className="group flex flex-col items-center text-center transition-all duration-300"
              >
                {/* Product Image Frame */}
                <div 
                  className="relative overflow-hidden mb-6 cursor-pointer rounded-[24px] bg-[#E9D9CF]/30 w-full aspect-[4/5] flex items-center justify-center p-8 group-hover:bg-[#E9D9CF]/40 transition-colors"
                  onClick={() => onQuickView(product)}
                >
                  <div className="w-full h-full border border-[#9C8173]/20 rounded-[20px] flex items-center justify-center flex-col gap-4 text-[#2D2421]/30 transition-transform duration-500 group-hover:scale-105">
                    <svg className="w-16 h-16 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="8" y="7" width="8" height="14" rx="2" />
                      <path d="M10 7V4h4v3" />
                      <path d="M9 2h6" />
                      <line x1="8" y1="12" x2="16" y2="12" strokeDasharray="2 2" />
                    </svg>
                    <span className="font-serif italic text-lg opacity-40 text-center px-4 leading-tight">{product.name}</span>
                  </div>

                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-[#3A2B27] text-[#F6F0E9] text-[9px] font-semibold tracking-widest uppercase px-3 py-1.5 z-10 rounded-full shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  
                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-0 bg-[#3A2B27]/0 group-hover:bg-[#3A2B27]/5 transition-colors duration-500 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdd(product);
                      }}
                      className="w-full bg-[#3A2B27] text-[#F6F0E9] py-3.5 rounded-xl text-[11px] font-semibold tracking-wider uppercase hover:bg-[#B98772] transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-500 ease-out flex items-center justify-center gap-2"
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          ADDED
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          QUICK ADD
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Text Info */}
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B98772] uppercase block mb-1.5 opacity-80">
                  {product.category}
                </span>
                
                <h3
                  onClick={() => onQuickView(product)}
                  className="font-serif text-xl lg:text-2xl text-[#2D2421] font-normal leading-tight group-hover:text-[#B98772] transition-colors cursor-pointer mb-2"
                >
                  {product.name}
                </h3>
                
                <div className="flex items-baseline justify-center gap-2 mt-1">
                  <span className="text-sm font-semibold text-[#2D2421]">
                    \\${product.price}.00
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-[#2D2421]/40 line-through">
                      \\${product.originalPrice}.00
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>`;

const startIndex = content.indexOf('<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">');
const endIndex = content.indexOf('{/* View All CTA */}');
if (startIndex !== -1 && endIndex !== -1) {
  const final = content.substring(0, startIndex) + newGrid.replace(/\\$/g, '$') + '\n\n        ' + content.substring(endIndex);
  fs.writeFileSync('src/components/BestsellersSection.tsx', final);
  console.log('patched');
} else {
  console.log('not found');
}

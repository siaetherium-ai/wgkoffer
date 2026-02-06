

import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { StorageService } from '../services/storage';
import { BRANDS, SIZES, CONDITIONS } from '../constants';
import { useParams } from 'react-router-dom';

export const CollectionPage = () => {
  const { category } = useParams<{ category?: string }>();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  
  const allProducts = StorageService.getProducts().filter(p => p.status !== 'draft');

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState(5000);

  useEffect(() => {
    setSelectedBrands([]); 
  }, [category]);

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const getTitle = () => {
    if (!category) return "Colección Completa";
    if (category === 'new') return "Novedades & Drops";
    if (category === 'vintage') return "The Vault (Vintage)";
    return `Colección ${category.charAt(0).toUpperCase() + category.slice(1)}`;
  };

  const filteredProducts = allProducts.filter(product => {
    if (category === 'jordan' && product.brand !== 'Jordan') return false;
    if (category === 'yeezy' && !product.brand.toLowerCase().includes('yeezy')) return false;
    if (category === 'new' && !product.isNew) return false;
    if (category === 'vintage' && product.condition !== 'Pre-owned') return false;

    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
    if (product.price > priceRange) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'newest') {
        const dateA = a.release_date ? new Date(a.release_date).getTime() : 0;
        const dateB = b.release_date ? new Date(b.release_date).getTime() : 0;
        return dateB - dateA;
    }
    return 0; // featured
  });

  return (
    <div className="bg-brand-offwhite min-h-screen">
      <div className="pt-32 pb-20 max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-black/10 pb-6">
          <div>
            <span className="text-brand-gold font-mono text-sm tracking-widest uppercase mb-2 block">Premium Selection</span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl uppercase mb-2 text-brand-black">{getTitle()}</h1>
            <p className="text-gray-500 text-sm font-sans">{filteredProducts.length} Resultados encontrados</p>
          </div>
          
          <div className="flex items-center gap-4 mt-8 md:mt-0 w-full md:w-auto">
            <button 
              className="md:hidden flex-1 flex items-center justify-center space-x-2 border border-black py-3 px-4 font-bold text-sm uppercase tracking-wider"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <Filter size={16} />
              <span>Filtros</span>
            </button>
            
            <div className="relative flex-1 md:w-56">
              <select 
                className="w-full appearance-none bg-transparent border-b border-black text-brand-black py-3 px-0 pr-8 leading-tight focus:outline-none text-sm font-bold uppercase tracking-wider cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Orden: Destacados</option>
                <option value="newest">Orden: Más Recientes</option>
                <option value="price-asc">Precio: Bajo a Alto</option>
                <option value="price-desc">Precio: Alto a Bajo</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-0 text-brand-black">
                <ChevronDown size={14} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-16">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              
              {/* Brands */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 text-brand-black">Marcas</h3>
                <div className="space-y-3">
                  {BRANDS.map(brand => (
                    <label key={brand} className="flex items-center space-x-3 cursor-pointer group">
                      <div className={`w-4 h-4 border border-black flex items-center justify-center transition-all ${selectedBrands.includes(brand) ? 'bg-black' : 'bg-transparent'}`}>
                        {selectedBrands.includes(brand) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={selectedBrands.includes(brand)} 
                        onChange={() => toggleBrand(brand)} 
                      />
                      <span className="text-sm text-gray-600 group-hover:text-black font-medium uppercase tracking-wide transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Slider Simulation */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 text-brand-black">Precio Máximo</h3>
                <input 
                  type="range" 
                  min="0" 
                  max="5000" 
                  step="100" 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-0.5 bg-gray-300 appearance-none cursor-pointer accent-black"
                />
                <div className="flex justify-between text-xs font-bold font-mono text-gray-500 mt-3">
                  <span>$0</span>
                  <span>${priceRange.toLocaleString()}+</span>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 text-brand-black">Tallas (US)</h3>
                <div className="grid grid-cols-4 gap-2">
                  {SIZES.map(size => (
                    <button key={size} className="border border-gray-200 text-[10px] py-2 hover:border-black hover:bg-black hover:text-white transition-all font-mono">
                      {size.replace('US ', '')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 text-brand-black">Condición</h3>
                <div className="space-y-3">
                  {CONDITIONS.map(cond => (
                    <label key={cond} className="flex items-center space-x-3 cursor-pointer group">
                       <div className="w-4 h-4 border border-gray-300 group-hover:border-black"></div>
                      <span className="text-sm text-gray-600 group-hover:text-black uppercase tracking-wide">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => {setSelectedBrands([]); setPriceRange(5000);}}
                className="text-xs text-gray-400 hover:text-black underline uppercase tracking-widest"
              >
                Limpiar Filtros
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-32">
                <p className="text-gray-500 mb-6 font-serif text-xl italic">No se encontraron productos que coincidan con tu búsqueda.</p>
                <button 
                  onClick={() => {setSelectedBrands([]); setPriceRange(5000);}}
                  className="bg-brand-black text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-black transition-colors"
                >
                  Ver Todo
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
            <div className="relative bg-white w-4/5 max-w-sm h-full shadow-2xl flex flex-col animate-slide-up">
              <div className="p-6 border-b flex justify-between items-center">
                <h2 className="font-serif font-bold text-xl uppercase">Filtros</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)}><X size={24} /></button>
              </div>
              <div className="p-6 space-y-8 overflow-y-auto flex-1">
                <div>
                  <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Marcas</h3>
                  {BRANDS.map(brand => (
                    <div key={brand} onClick={() => toggleBrand(brand)} className="py-3 flex items-center justify-between border-b border-gray-50">
                      <span className={`text-sm ${selectedBrands.includes(brand) ? 'font-bold text-black' : 'text-gray-600'}`}>{brand}</span>
                      {selectedBrands.includes(brand) && <div className="w-2 h-2 bg-black rounded-full"></div>}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t bg-gray-50">
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-widest text-xs"
                >
                  Ver {filteredProducts.length} Resultados
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

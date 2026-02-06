import React from 'react';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  variant?: 'standard' | 'minimal' | 'featured';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'standard' }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first available size or just trigger add logic if needed
    // For now, let's just add the first available size as a quick action demo
    const availableSize = product.sizes.find(s => s.stock > 0);
    if(availableSize) {
        addToCart(product, availableSize.size);
    } else {
        alert("Out of stock");
    }
  };

  if (variant === 'featured') {
    return (
      <div className="group relative w-full h-full min-h-[500px] overflow-hidden bg-brand-offwhite">
        <Link to={`/product/${product.id}`} className="block h-full">
            <div className="absolute inset-0 bg-gray-100 transition-transform duration-1000 group-hover:scale-105">
                <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply"
                />
            </div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-white/90 via-white/50 to-transparent pt-32">
                <span className="text-brand-gold font-mono text-xs tracking-widest uppercase mb-2 block">
                    {product.brand}
                </span>
                <h3 className="font-serif font-bold text-3xl text-brand-black leading-none mb-4 group-hover:text-brand-gold transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center justify-between border-t border-black/10 pt-4">
                    <span className="font-mono text-lg font-bold">${product.price.toLocaleString()}</span>
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        Shop Now <ArrowRight size={14} />
                    </span>
                </div>
            </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative bg-white transition-all duration-500 hover:shadow-2xl">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
        {product.isHot && (
          <span className="bg-brand-gold text-white text-[10px] font-bold px-3 py-1 tracking-widest uppercase font-mono shadow-sm">
            Trending
          </span>
        )}
        {product.condition === 'Pre-owned' && (
          <span className="bg-brand-black text-white text-[10px] font-bold px-3 py-1 tracking-widest uppercase font-mono shadow-sm">
            Vault
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button className="absolute top-4 right-4 z-20 text-gray-300 hover:text-brand-red transition-colors opacity-0 group-hover:opacity-100 duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
        <Heart size={20} />
      </button>

      {/* Image Area */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out mix-blend-multiply"
        />
        {product.images[1] && (
          <img 
            src={product.images[1]} 
            alt={product.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-multiply"
          />
        )}
        
        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/90 backdrop-blur-sm border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Quick Add</span>
            <button 
                onClick={handleQuickAdd}
                className="bg-brand-black text-white p-2 rounded-full hover:bg-brand-gold hover:text-black transition-colors"
            >
                <ShoppingBag size={14} />
            </button>
        </div>
      </Link>

      {/* Info Area */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400 font-mono text-xs uppercase tracking-wider">{product.brand}</span>
            <span className="font-mono font-bold text-sm">${product.price.toLocaleString()}</span>
        </div>
        <h3 className="font-serif text-lg text-brand-black leading-tight group-hover:text-brand-gold transition-colors line-clamp-2 min-h-[3rem]">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
      </div>
    </div>
  );
};
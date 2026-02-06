import React, { useRef, useEffect } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export const CartDropdown = () => {
  const { cart, isCartOpen, toggleCart, removeFromCart, subtotal, totalItems } = useCart();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && isCartOpen) {
        toggleCart();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCartOpen, toggleCart]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    toggleCart();
    navigate('/cart');
  };

  return (
    <div className="absolute top-full right-0 mt-2 w-96 bg-white shadow-2xl z-50 border border-gray-100 animate-fade-in-up" ref={dropdownRef}>
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
        <h3 className="font-serif font-bold text-lg uppercase flex items-center gap-2">
           Tu Bolsa ({totalItems})
        </h3>
        <button onClick={toggleCart} className="text-gray-400 hover:text-black transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
        {cart.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4 font-serif italic">Tu bolsa está vacía.</p>
            <button 
              onClick={toggleCart}
              className="text-brand-black font-bold text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors"
            >
              Ver Novedades
            </button>
          </div>
        ) : (
          cart.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 border-b border-gray-50 pb-6 last:border-0 last:pb-0">
              <div className="w-20 h-20 bg-gray-50 flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm line-clamp-2 leading-tight mb-1 font-serif">{item.name}</h4>
                <div className="flex justify-between items-center text-xs text-gray-500 mb-2 font-mono uppercase">
                  <span>Talla: {item.selectedSize.replace('US ', '')}</span>
                  <span>Qty: {item.quantity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-brand-black font-mono">${(item.price * item.quantity).toLocaleString()}</span>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-500 text-xs uppercase tracking-widest">Subtotal</span>
            <span className="font-serif font-bold text-xl">${subtotal.toLocaleString()}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
             <Link 
              to="/cart" 
              onClick={toggleCart}
              className="bg-white border border-black text-black py-3 text-xs font-bold uppercase tracking-widest text-center hover:bg-black hover:text-white transition-colors"
            >
              Ver Bolsa
            </Link>
            <button 
              onClick={handleCheckout}
              className="bg-brand-black text-white py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-black transition-colors"
            >
              Checkout <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
  const shippingCost = subtotal > 300 ? 0 : 15;
  const total = subtotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-brand-offwhite">
        <h1 className="font-serif font-bold text-4xl mb-6 text-brand-black">TU BOLSA ESTÁ VACÍA</h1>
        <p className="text-gray-500 mb-10 text-lg font-serif italic">Parece que no has añadido ningún sneaker exclusivo todavía.</p>
        <Link 
            to="/collections" 
            className="bg-brand-black text-white px-10 py-4 font-bold tracking-[0.2em] uppercase hover:bg-brand-gold hover:text-black transition-colors text-xs"
        >
            Explorar Colección
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-offwhite min-h-screen pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <h1 className="font-serif font-bold text-4xl md:text-5xl uppercase mb-12 text-brand-black">Tu Bolsa ({totalItems})</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
              <div className="space-y-0">
                  {cart.map((item) => (
                      <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col sm:flex-row gap-8 p-8 border-b border-black/10 bg-white first:rounded-t-sm last:rounded-b-sm">
                          <Link to={`/product/${item.id}`} className="w-full sm:w-40 aspect-square bg-gray-50 flex-shrink-0">
                              <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                          </Link>
                          
                          <div className="flex-1 flex flex-col justify-between">
                              <div>
                                  <div className="flex justify-between items-start mb-4">
                                      <h3 className="font-serif font-bold text-xl max-w-[80%] leading-tight text-brand-black">
                                          <Link to={`/product/${item.id}`}>{item.name}</Link>
                                      </h3>
                                      <span className="font-mono font-bold text-xl">${(item.price * item.quantity).toLocaleString()}</span>
                                  </div>
                                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Talla: <span className="text-black font-bold">{item.selectedSize.replace('US ', '')}</span></p>
                                  <p className="text-gray-400 text-xs uppercase tracking-wider">SKU: {item.sku}</p>
                              </div>

                              <div className="flex justify-between items-end mt-6 sm:mt-0">
                                  <div className="flex items-center border border-gray-200">
                                      <button 
                                          onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                                          className="p-3 hover:bg-gray-100 transition-colors"
                                          disabled={item.quantity <= 1}
                                      >
                                          <Minus size={14} />
                                      </button>
                                      <span className="w-12 text-center font-bold text-sm font-mono">{item.quantity}</span>
                                      <button 
                                          onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                                          className="p-3 hover:bg-gray-100 transition-colors"
                                      >
                                          <Plus size={14} />
                                      </button>
                                  </div>
                                  <button 
                                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                                      className="text-gray-400 hover:text-red-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                                  >
                                      <Trash2 size={16} /> Eliminar
                                  </button>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 mt-16 lg:mt-0">
              <div className="bg-white p-8 sticky top-32 border border-black/5 shadow-sm">
                  <h2 className="font-serif font-bold text-2xl uppercase mb-8 pb-4 border-b border-black">Resumen</h2>
                  
                  <div className="space-y-6 mb-8">
                      <div className="flex justify-between text-sm uppercase tracking-wide">
                          <span className="text-gray-500">Subtotal</span>
                          <span className="font-bold font-mono">${subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm uppercase tracking-wide">
                          <span className="text-gray-500">Envío Estimado</span>
                          <span className="font-bold font-mono">{shippingCost === 0 ? 'GRATIS' : `$${shippingCost.toLocaleString()}`}</span>
                      </div>
                      {shippingCost === 0 && (
                          <p className="text-brand-gold text-xs text-right font-bold uppercase tracking-widest">¡Envío Gratis Aplicado!</p>
                      )}
                  </div>

                  <div className="border-t border-black pt-6 mb-8">
                      <div className="flex justify-between items-end">
                          <span className="font-serif font-bold text-xl uppercase">Total</span>
                          <span className="font-mono font-bold text-3xl">${total.toLocaleString()}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider text-right">Impuestos calculados en el checkout</p>
                  </div>

                  <button className="w-full bg-brand-black text-white py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-gold hover:text-black transition-colors flex items-center justify-center gap-3 mb-6">
                      Checkout Seguro <ArrowRight size={16} />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-gray-400 text-[10px] uppercase tracking-widest">
                      <ShieldCheck size={14} />
                      <span>Transacción Encriptada 256-bit SSL</span>
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};
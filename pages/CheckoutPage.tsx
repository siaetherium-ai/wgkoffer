
import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Truck, CreditCard, Lock, ArrowLeft, CheckCircle, Smartphone, UserPlus, MapPin, Package, Bitcoin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storage';
import { Order, ShippingAddress } from '../types';

export const CheckoutPage = () => {
  const { cart, subtotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState<'info' | 'shipping' | 'payment' | 'processing' | 'success'>('info');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const navigate = useNavigate();

  // Form State
  const [address, setAddress] = useState<ShippingAddress>({
      firstName: user?.full_name?.split(' ')[0] || '',
      lastName: user?.full_name?.split(' ')[1] || '',
      email: user?.email || '',
      address: '',
      city: '',
      country: 'Puerto Rico',
      zip: ''
  });

  // Derived Logic
  const shippingCost = subtotal > 300 ? 0 : 15;
  const total = subtotal + shippingCost;
  
  // Mock Crypto Conversion
  const cryptoTotal = (total / 96500).toFixed(6); 

  // Simulate Payment Processing
  const handlePayment = () => {
    setStep('processing');
    
    // Simulate API Delay
    setTimeout(() => {
        // Create Order Object
        const newOrder: Order = {
            id: `WGK-${Date.now().toString().slice(-6)}`,
            user_id: user?.id,
            order_number: `WGK-${Date.now().toString().slice(-6)}`,
            customerName: `${address.firstName} ${address.lastName}`,
            customerEmail: address.email,
            shipping_address: address,
            items: [...cart],
            subtotal: subtotal,
            shipping_amount: shippingCost,
            tax_amount: 0,
            discount_amount: 0,
            total: total,
            status: 'pending', // Initial status
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            payment_method: selectedPayment === 'card' ? 'Credit Card (Stripe)' : selectedPayment,
            payment_status: 'paid',
            currency: 'USD',
            tracking_number: undefined
        };

        // Save to "DB"
        StorageService.saveOrder(newOrder);
        
        // Clear Local Cart
        clearCart();
        
        // Show Success
        setStep('success');
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setAddress({...address, [e.target.name]: e.target.value});
  };

  if (cart.length === 0 && step !== 'success') {
     return <div className="pt-32 text-center font-serif min-h-[50vh] flex flex-col justify-center items-center">
         <p className="text-xl mb-4">Tu bolsa está vacía.</p>
         <Link to="/collections" className="underline font-bold hover:text-brand-gold">Volver al catálogo</Link>
     </div>;
  }

  if (step === 'success') {
      return (
        <div className="min-h-screen bg-brand-offwhite flex items-center justify-center p-6 pt-24">
            <div className="bg-white p-12 max-w-lg w-full text-center shadow-2xl border-t-4 border-brand-gold animate-fade-in-up rounded-lg">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                    <CheckCircle className="text-green-600" size={48} />
                </div>
                <h1 className="font-serif font-bold text-3xl md:text-4xl mb-4 text-brand-black">¡Orden Confirmada!</h1>
                <p className="text-gray-500 mb-8 font-light text-lg">
                    Gracias por tu compra, <span className="font-bold text-black">{address.firstName}</span>.
                    <br/>Hemos enviado el recibo a <span className="underline">{address.email}</span>.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left border border-gray-200">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
                         <span className="text-xs text-gray-500 uppercase tracking-widest">Estado</span>
                         <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Procesando</span>
                    </div>
                    <p className="text-sm text-gray-600">Te notificaremos cuando tu orden sea enviada.</p>
                </div>
                <button onClick={() => navigate('/profile')} className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-black transition-colors shadow-lg">
                    Ver mis Pedidos
                </button>
            </div>
        </div>
      );
  }

  if (step === 'processing') {
      return (
        <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-white p-4 fixed inset-0 z-50">
            <div className="relative mb-8">
                <div className="w-24 h-24 border-4 border-brand-gold/30 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-brand-gold border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                <ShieldCheck className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-brand-gold" size={32} />
            </div>
            <h2 className="font-serif text-3xl mb-4">Procesando Pago</h2>
            <div className="space-y-2 text-center text-sm font-mono text-gray-400">
                <p className="animate-pulse">Contactando banco...</p>
                <p className="animate-pulse delay-100">Verificando inventario...</p>
                <p className="animate-pulse delay-200">Confirmando transacción segura...</p>
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-brand-offwhite pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column - Steps */}
            <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <Link to="/cart" className="hover:text-black flex items-center gap-1"><ArrowLeft size={14} /> Volver</Link>
                    <span>/</span>
                    <span className={step === 'info' ? 'text-black font-bold border-b border-black' : ''}>1. Info</span>
                    <span>/</span>
                    <span className={step === 'shipping' ? 'text-black font-bold border-b border-black' : ''}>2. Envío</span>
                    <span>/</span>
                    <span className={step === 'payment' ? 'text-black font-bold border-b border-black' : ''}>3. Pago</span>
                </div>

                <div className="bg-white p-8 lg:p-10 shadow-lg border border-gray-100 rounded-lg">
                    {step === 'info' && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-100 pb-4">
                                <h2 className="font-serif font-bold text-3xl">Datos de Cliente</h2>
                                {!isAuthenticated && (
                                    <div className="bg-brand-black text-brand-gold px-4 py-2 text-xs font-bold uppercase tracking-wide flex items-center gap-2 rounded">
                                        <UserPlus size={14} />
                                        <span>Modo Invitado</span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Nombre</label>
                                    <input name="firstName" type="text" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" value={address.firstName} onChange={handleInputChange} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Apellidos</label>
                                    <input name="lastName" type="text" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" value={address.lastName} onChange={handleInputChange} />
                                </div>
                            </div>
                            
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-500">Email</label>
                                <input name="email" type="email" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" value={address.email} onChange={handleInputChange} />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase text-gray-500">Dirección</label>
                                <input name="address" type="text" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" placeholder="Calle, Número, Apto" value={address.address} onChange={handleInputChange} />
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Ciudad</label>
                                    <input name="city" type="text" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" value={address.city} onChange={handleInputChange} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">País</label>
                                    <select name="country" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors bg-white" value={address.country} onChange={handleInputChange}>
                                        <option>Puerto Rico</option>
                                        <option>United States</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">ZIP</label>
                                    <input name="zip" type="text" className="w-full border-b-2 border-gray-200 p-2 focus:border-brand-black outline-none transition-colors" value={address.zip} onChange={handleInputChange} />
                                </div>
                            </div>

                            <button 
                                onClick={() => {
                                    if(address.address && address.email) setStep('shipping');
                                    else alert("Por favor completa los campos requeridos");
                                }} 
                                className="w-full bg-brand-black text-white py-5 font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors shadow-lg mt-4"
                            >
                                Continuar a Envíos
                            </button>
                        </div>
                    )}

                    {step === 'shipping' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="font-serif font-bold text-3xl">Método de Envío</h2>
                            
                            {/* Summary of Info */}
                            <div className="bg-gray-50 p-4 rounded border border-gray-200 flex justify-between items-center text-sm">
                                <div className="flex gap-3 items-center">
                                    <MapPin size={16} className="text-gray-500"/>
                                    <div className="flex flex-col">
                                        <span className="font-bold">Enviar a:</span>
                                        <span className="text-gray-600">{address.address}, {address.city}, {address.zip}</span>
                                    </div>
                                </div>
                                <button onClick={() => setStep('info')} className="text-xs underline text-brand-black font-bold">Editar</button>
                            </div>

                            <div className="space-y-4">
                                <label className="border-2 border-brand-black p-6 flex justify-between items-center bg-white cursor-pointer rounded-lg relative overflow-hidden group shadow-sm transition-all hover:shadow-md">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold"></div>
                                    <input type="radio" name="shipping" defaultChecked className="hidden" />
                                    <div className="flex items-center gap-4">
                                        <div className="bg-brand-black text-white p-2 rounded-full">
                                            <Truck size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg">WGK Secure Express</p>
                                            <p className="text-xs text-gray-500">3-5 Días • Doble Caja • Asegurado</p>
                                        </div>
                                    </div>
                                    <span className="font-bold text-lg">{shippingCost === 0 ? 'GRATIS' : `$${shippingCost}`}</span>
                                </label>

                                <label className="border border-gray-200 p-6 flex justify-between items-center bg-gray-50 cursor-not-allowed rounded-lg opacity-60 grayscale">
                                    <input type="radio" name="shipping" disabled className="hidden" />
                                    <div className="flex items-center gap-4">
                                        <div className="bg-gray-200 text-gray-500 p-2 rounded-full">
                                            <Truck size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg">Same Day Delivery (San Juan)</p>
                                            <p className="text-xs text-gray-500">No disponible para {address.zip}</p>
                                        </div>
                                    </div>
                                    <span className="font-bold text-lg">$25.00</span>
                                </label>
                            </div>

                            <button onClick={() => setStep('payment')} className="w-full bg-brand-black text-white py-5 font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors shadow-lg">
                                Continuar a Pago
                            </button>
                        </div>
                    )}

                    {step === 'payment' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="font-serif font-bold text-3xl">Pago Seguro</h2>
                            
                            {/* Payment Methods Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <button 
                                    onClick={() => setSelectedPayment('card')}
                                    className={`p-4 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${selectedPayment === 'card' ? 'border-brand-black bg-gray-50 ring-1 ring-black' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <CreditCard size={24} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Tarjeta</span>
                                </button>
                                <button 
                                    onClick={() => setSelectedPayment('crypto')}
                                    className={`p-4 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${selectedPayment === 'crypto' ? 'border-brand-black bg-gray-50 ring-1 ring-black' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <Bitcoin size={24} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Crypto</span>
                                </button>
                                <button 
                                    onClick={() => setSelectedPayment('apple')}
                                    className={`p-4 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${selectedPayment === 'apple' ? 'border-brand-black bg-gray-50 ring-1 ring-black' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <Smartphone size={24} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Apple Pay</span>
                                </button>
                                <button 
                                    onClick={() => setSelectedPayment('split')}
                                    className={`p-4 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${selectedPayment === 'split' ? 'border-brand-black bg-gray-50 ring-1 ring-black' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <div className="flex -space-x-1">
                                        <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Split</span>
                                </button>
                            </div>

                            {/* Dynamic Payment Form */}
                            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                                {selectedPayment === 'card' && (
                                    <div className="space-y-4 animate-fade-in">
                                        <div className="relative">
                                            <CreditCard className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                            <input type="text" placeholder="4242 4242 4242 4242" className="w-full border border-gray-300 rounded p-3 pl-10 text-sm bg-white focus:border-brand-black outline-none" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder="MM / YY" className="w-full border border-gray-300 rounded p-3 text-sm bg-white focus:border-brand-black outline-none" />
                                            <input type="text" placeholder="CVC" className="w-full border border-gray-300 rounded p-3 text-sm bg-white focus:border-brand-black outline-none" />
                                        </div>
                                        <div className="text-xs text-gray-500 mt-2 flex justify-between">
                                            <span>Tarjeta de Prueba</span>
                                            <span className="font-mono">4242...</span>
                                        </div>
                                    </div>
                                )}

                                {selectedPayment === 'crypto' && (
                                    <div className="text-center space-y-4 animate-fade-in">
                                        <p className="text-sm font-bold text-gray-700">Total a pagar: {cryptoTotal} BTC</p>
                                        <div className="w-48 h-48 bg-white mx-auto p-2 rounded border border-gray-200">
                                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${cryptoTotal}`} alt="QR Code" className="w-full h-full" />
                                        </div>
                                        <p className="text-xs text-gray-500 font-mono">Escanea para pagar con cualquier wallet compatible.</p>
                                    </div>
                                )}

                                {selectedPayment === 'split' && (
                                    <div className="space-y-4 animate-fade-in">
                                        <p className="text-sm text-gray-600">Divide tu pago en 4 plazos sin intereses de <span className="font-bold text-black">${(total/4).toFixed(2)}</span>.</p>
                                        <div className="flex gap-2">
                                            {[1,2,3,4].map(i => (
                                                <div key={i} className={`flex-1 h-2 rounded-full ${i===1 ? 'bg-brand-black' : 'bg-gray-200'}`}></div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button onClick={handlePayment} className="w-full bg-brand-black text-white py-5 font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-black transition-colors flex items-center justify-center gap-2 shadow-xl">
                                <Lock size={14} /> Pagar ${total.toLocaleString()}
                            </button>
                            
                            <div className="flex items-center justify-center gap-2 text-gray-400 text-[10px] uppercase tracking-widest">
                                <ShieldCheck size={14} />
                                <span>Blockchain Verified Transaction</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column - Summary */}
            <div className="lg:col-span-5">
                <div className="bg-white p-8 shadow-lg border border-gray-100 rounded-lg sticky top-32">
                    <h3 className="font-serif font-bold text-2xl mb-6">Resumen de Orden</h3>
                    <div className="space-y-6 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {cart.map(item => (
                            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 group">
                                <div className="w-20 h-20 bg-gray-50 relative rounded-md overflow-hidden border border-gray-100">
                                    <img src={item.images[0]} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform" alt={item.name}/>
                                    <span className="absolute bottom-1 right-1 bg-brand-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-sm">{item.quantity}</span>
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-sm line-clamp-2 leading-tight">{item.name}</p>
                                    <p className="text-xs text-gray-500 mt-1 font-mono uppercase">{item.selectedSize.replace('US ', 'Talla ')}</p>
                                    {item.condition !== 'New' && <span className="text-[10px] bg-gray-100 px-1 rounded text-gray-600 mt-1 inline-block">{item.condition}</span>}
                                </div>
                                <div className="text-right">
                                    <p className="font-mono text-sm font-bold">${(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="border-t border-dashed border-gray-300 pt-6 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="font-bold font-mono">${subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Envío (Asegurado)</span>
                            <span className="font-bold font-mono">{shippingCost === 0 ? 'GRATIS' : `$${shippingCost}`}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500">
                            <span>Impuestos (Est.)</span>
                            <span>$0.00</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold border-t border-brand-black pt-6 mt-4 items-end">
                            <span className="font-serif uppercase">Total</span>
                            <div className="text-right">
                                <span className="font-mono block leading-none">${total.toLocaleString()}</span>
                                <span className="text-[10px] text-gray-400 font-normal uppercase tracking-wide">USD</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

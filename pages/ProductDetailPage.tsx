


import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, ChevronDown, Heart, Share2, Box, View, TrendingUp, Info, Award, Feather, AlertTriangle, Search } from 'lucide-react';
import { StorageService } from '../services/storage';
import { useCart } from '../context/CartContext';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const products = StorageService.getProducts();
  const product = products.find(p => p.id === id) || products[0];
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('description');
  const [is360Active, setIs360Active] = useState(false);

  const selectedSizeData = product.sizes.find(s => s.size === selectedSize);
  const isLowStock = selectedSizeData && selectedSizeData.stock < 3 && selectedSizeData.stock > 0;

  const handleAddToCart = () => {
    if (product && selectedSize) {
      addToCart(product, selectedSize);
    }
  };

  return (
    <div className="bg-white pt-24 animate-fade-in">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6">
        <nav className="text-[10px] uppercase tracking-widest text-gray-400 flex items-center space-x-3 font-mono">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-black transition-colors">Collections</Link>
          <span>/</span>
          <Link to={`/collections/${product.brand.toLowerCase()}`} className="hover:text-black transition-colors">{product.brand}</Link>
          <span>/</span>
          <span className="text-black font-bold truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-16 lg:pb-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-20">
          
          {/* Gallery / Viewer (Left - 7 cols) */}
          <div className="lg:col-span-7 mb-10 lg:mb-0">
            <div className="flex flex-col-reverse lg:flex-row gap-6 sticky top-24">
              {/* Thumbnails */}
              <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 hide-scrollbar lg:w-24 flex-shrink-0">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => {setSelectedImage(idx); setIs360Active(false);}}
                    className={`relative w-20 h-20 lg:w-24 lg:h-24 flex-shrink-0 border transition-all ${selectedImage === idx && !is360Active ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                  </button>
                ))}
              </div>
              
              {/* Main Image / Viewer */}
              <div className="relative flex-1 bg-brand-offwhite aspect-square group cursor-zoom-in overflow-hidden rounded-sm">
                
                {is360Active ? (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <div className="text-center">
                            <Box className="w-16 h-16 text-gray-400 mx-auto animate-spin-slow mb-4" />
                            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">Cargando Modelo 3D...</p>
                            <button onClick={() => setIs360Active(false)} className="mt-4 text-xs underline">Volver a fotos</button>
                        </div>
                    </div>
                ) : (
                    <img 
                    src={product.images[selectedImage]} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply transform transition-transform duration-700 group-hover:scale-110"
                    />
                )}

                {/* Immersive Controls */}
                <div className="absolute bottom-6 left-6 flex gap-2">
                    <button 
                        onClick={() => setIs360Active(!is360Active)}
                        className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 border border-white/20"
                    >
                        <Box size={14} /> {is360Active ? '2D View' : '360° View'}
                    </button>
                    <button className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 border border-white/20">
                        <View size={14} /> AR Try-On
                    </button>
                </div>

                {/* Tags */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                    {product.authenticity_score === 100 && (
                        <div className="bg-brand-black/90 backdrop-blur text-brand-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border border-brand-gold/30 shadow-lg">
                            <ShieldCheck size={12} /> WGK Verified
                        </div>
                    )}
                </div>

                <div className="absolute top-6 right-6">
                  <button className="bg-white/80 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-colors">
                    <Share2 size={20} className="text-black" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* LUXURY DETAILS SECTION (Below Fold) */}
            <div className="mt-24 space-y-24">
                
                {/* 1. The Story */}
                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <span className="h-px bg-gray-200 flex-1"></span>
                        <h3 className="font-serif font-bold text-2xl uppercase">The Legacy</h3>
                        <span className="h-px bg-gray-200 flex-1"></span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <h4 className="font-bold text-lg mb-4">Origins</h4>
                            <p className="text-gray-600 leading-relaxed font-serif text-lg italic mb-6">
                                "{product.description}"
                            </p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                Este modelo representa un hito en la cultura sneaker. Diseñado originalmente para el rendimiento en cancha, ha trascendido para convertirse en un icono de la moda urbana global.
                            </p>
                        </div>
                        <div className="order-1 md:order-2 bg-gray-100 h-64 md:h-auto overflow-hidden rounded relative">
                             <img src={product.images[1] || product.images[0]} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000" />
                             <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Archival Image</div>
                        </div>
                    </div>
                </section>

                {/* 2. Authenticity */}
                <section className="bg-gray-50 p-8 md:p-12 rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
                        <ShieldCheck size={300} />
                    </div>
                    <div className="relative z-10">
                        <h3 className="font-serif font-bold text-2xl uppercase mb-8 flex items-center gap-3">
                            <Award className="text-brand-gold" /> Authenticity Guarantee
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h5 className="font-bold text-sm uppercase tracking-wide mb-2 flex items-center gap-2"><Search size={16}/> 12-Point Check</h5>
                                <p className="text-xs text-gray-500 leading-relaxed">Cada par pasa por una inspección rigurosa verificando costuras, materiales, códigos UPC y consistencia de fábrica.</p>
                            </div>
                            <div>
                                <h5 className="font-bold text-sm uppercase tracking-wide mb-2 flex items-center gap-2"><Feather size={16}/> Premium Materials</h5>
                                <p className="text-xs text-gray-500 leading-relaxed">Garantizamos que el cuero, suede o primeknit corresponden exactamente a las especificaciones del lanzamiento original.</p>
                            </div>
                            <div>
                                <h5 className="font-bold text-sm uppercase tracking-wide mb-2 flex items-center gap-2"><ShieldCheck size={16}/> WGK Tag</h5>
                                <p className="text-xs text-gray-500 leading-relaxed">Una vez verificado, aplicamos nuestro tag de seguridad NFC. Escanéalo para ver el certificado digital.</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
          </div>

          {/* Product Info (Right - 5 cols) */}
          <div className="lg:col-span-5 h-fit sticky top-24">
            <div className="mb-6">
              <div className="flex justify-between items-start">
                  <Link to={`/collections/${product.brand.toLowerCase()}`} className="text-brand-gold font-mono text-xs tracking-widest uppercase mb-3 inline-block hover:underline">
                    {product.brand}
                  </Link>
                  <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                      <TrendingUp size={12} /> Alta Demanda
                  </div>
              </div>
              <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-black leading-[1.1] mb-4">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-8 border-b border-gray-100 pb-6">
                <div className="flex text-brand-black">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-xs text-gray-500 font-mono tracking-wider">SKU: {product.sku}</span>
              </div>
            </div>

            <div className="mb-8">
                <div className="flex items-baseline space-x-4 mb-2">
                    <span className="text-3xl font-mono font-bold text-brand-black">${product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                        <span className="text-lg text-gray-400 line-through font-mono decoration-red-500 decoration-2">${product.originalPrice.toLocaleString()}</span>
                    )}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider">
                    <Info size={12} />
                    <span>Precio basado en mercado real</span>
                </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-xs uppercase tracking-widest">Seleccionar Talla (US)</h3>
                <button className="text-xs text-gray-500 underline uppercase tracking-wider hover:text-black">Guía de Tallas</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map(({ size, stock }) => (
                  <button
                    key={size}
                    disabled={stock === 0}
                    onClick={() => setSelectedSize(size)}
                    className={`
                      py-3 text-xs font-bold border transition-all font-mono relative overflow-hidden group
                      ${stock === 0 ? 'bg-gray-50 text-gray-300 cursor-not-allowed border-transparent' : ''}
                      ${selectedSize === size ? 'border-brand-black bg-brand-black text-white shadow-lg' : 'border-gray-200 hover:border-brand-black text-brand-black bg-white'}
                    `}
                  >
                    {size.replace('US ', '')}
                    {stock === 0 && <span className="absolute inset-0 flex items-center justify-center text-gray-300 opacity-50 text-lg select-none">\</span>}
                  </button>
                ))}
              </div>
              {/* Dynamic Stock Message */}
              {isLowStock && (
                <div className="mt-4 text-brand-red text-xs font-bold uppercase tracking-widest flex items-center animate-pulse gap-2 bg-red-50 p-2 rounded">
                   <AlertTriangle size={14} />
                   ¡Solo queda {selectedSizeData?.stock} par en esta talla!
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-10">
              <button 
                className="w-full bg-brand-black text-white py-5 font-bold text-xs tracking-[0.2em] uppercase hover:bg-brand-gold hover:text-black transition-all duration-300 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group"
                disabled={!selectedSize}
                onClick={handleAddToCart}
              >
                <span className="group-hover:hidden">{selectedSize ? `Añadir al Carrito — $${product.price.toLocaleString()}` : 'Selecciona tu Talla'}</span>
                <span className="hidden group-hover:inline">Compra Segura</span>
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                  <button className="w-full bg-white border border-black text-black py-4 font-bold text-xs tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all">
                    Comprar Ahora
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.2em] border border-gray-200 hover:border-brand-red hover:text-brand-red transition-colors">
                    <Heart size={14} /> Wishlist
                  </button>
              </div>
            </div>

            {/* Micro-Features */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                <div className="text-center p-4 bg-gray-50 rounded">
                    <ShieldCheck className="mx-auto mb-2 text-brand-black" size={20} strokeWidth={1.5} />
                    <p className="text-[10px] uppercase font-bold text-gray-500">Autenticidad 100%</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded">
                    <Truck className="mx-auto mb-2 text-brand-black" size={20} strokeWidth={1.5} />
                    <p className="text-[10px] uppercase font-bold text-gray-500">Envío Express</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded">
                    <Box className="mx-auto mb-2 text-brand-black" size={20} strokeWidth={1.5} />
                    <p className="text-[10px] uppercase font-bold text-gray-500">Double Boxed</p>
                </div>
            </div>

            {/* Accordions */}
            <div className="mt-8 border-t border-black">
              <AccordionItem 
                title="Especificaciones" 
                isOpen={activeTab === 'specs'} 
                onClick={() => setActiveTab(activeTab === 'specs' ? '' : 'specs')}
              >
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-xs py-4 text-gray-600">
                    <div>
                        <span className="block font-bold text-black mb-1">Marca</span>
                        {product.brand}
                    </div>
                    <div>
                        <span className="block font-bold text-black mb-1">Modelo</span>
                        {product.name}
                    </div>
                    <div>
                        <span className="block font-bold text-black mb-1">Estilo (SKU)</span>
                        <span className="font-mono">{product.sku}</span>
                    </div>
                    <div>
                        <span className="block font-bold text-black mb-1">Colorway</span>
                        {product.color}
                    </div>
                    <div>
                        <span className="block font-bold text-black mb-1">Lanzamiento</span>
                        {product.release_date || 'N/A'}
                    </div>
                </div>
              </AccordionItem>
              
              <AccordionItem 
                title="Envíos & Devoluciones" 
                isOpen={activeTab === 'shipping'} 
                onClick={() => setActiveTab(activeTab === 'shipping' ? '' : 'shipping')}
              >
                <p className="text-sm text-gray-600 leading-relaxed pb-6 pt-2">
                  Procesamos órdenes en 24-48 horas hábiles. <br/><br/>
                  <strong>Puerto Rico & USA:</strong> USPS Priority Mail (2-4 días).<br/>
                  <strong>Internacional:</strong> DHL Express (3-7 días).<br/><br/>
                  Todas las ventas de productos limitados son finales para proteger la integridad del producto, a menos que exista un error de nuestra parte.
                </p>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AccordionItem = ({ title, children, isOpen, onClick }: { title: string, children?: React.ReactNode, isOpen: boolean, onClick: () => void }) => (
  <div className="border-b border-gray-200">
    <button 
      className="w-full py-5 flex justify-between items-center text-left focus:outline-none group"
      onClick={onClick}
    >
      <span className={`font-bold text-xs uppercase tracking-[0.2em] ${isOpen ? 'text-brand-black' : 'text-gray-500 group-hover:text-black'}`}>{title}</span>
      <ChevronDown size={16} className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    <div 
      className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
    >
      {children}
    </div>
  </div>
);

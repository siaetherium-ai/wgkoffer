
import React, { useState } from 'react';
import { TrendingUp, Plus, X, BarChart2, DollarSign, Save } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Link } from 'react-router-dom';

export const PortfolioSimulator = () => {
  const [budget, setBudget] = useState(5000);
  const [selectedItems, setSelectedItems] = useState<Product[]>([]);
  const [brandFilter, setBrandFilter] = useState('All');

  const totalCost = selectedItems.reduce((acc, item) => acc + item.price, 0);
  const projectedValue = selectedItems.reduce((acc, item) => acc + (item.marketValue || item.price * 1.1), 0);
  const growth = ((projectedValue - totalCost) / totalCost) * 100;

  const addItem = (product: Product) => {
    if (totalCost + product.price <= budget) {
      setSelectedItems([...selectedItems, product]);
    } else {
      alert("Excede tu presupuesto simulado.");
    }
  };

  const removeItem = (index: number) => {
    const newItems = [...selectedItems];
    newItems.splice(index, 1);
    setSelectedItems(newItems);
  };

  const filteredProducts = PRODUCTS.filter(p => brandFilter === 'All' || p.brand === brandFilter);

  return (
    <div className="min-h-screen bg-brand-offwhite pt-24 pb-20">
      
      {/* Hero Header */}
      <div className="bg-brand-black text-white py-16 mb-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <span className="text-brand-gold font-mono text-xs tracking-widest uppercase mb-4 block">Herramienta Pública</span>
            <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6">PORTFOLIO SIMULATOR</h1>
            <p className="text-gray-400 max-w-2xl text-lg font-light">
                Diseña tu colección ideal y analiza su potencial de inversión. <br/>
                No se requiere cuenta para explorar.
            </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Control Panel (Left) */}
            <div className="lg:col-span-4 space-y-8">
                {/* Budget Setting */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 sticky top-32">
                    <h3 className="font-serif font-bold text-xl mb-6">Configuración</h3>
                    
                    <div className="mb-8">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Presupuesto Inicial</label>
                        <div className="flex items-center gap-4">
                            <input 
                                type="range" 
                                min="1000" 
                                max="50000" 
                                step="500" 
                                value={budget} 
                                onChange={(e) => setBudget(Number(e.target.value))}
                                className="w-full accent-brand-black"
                            />
                            <span className="font-mono font-bold text-lg">${budget.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="space-y-4 border-t border-gray-100 pt-6">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Items Seleccionados</span>
                            <span className="font-bold">{selectedItems.length}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Costo Total</span>
                            <span className={`font-mono font-bold ${totalCost > budget ? 'text-red-500' : 'text-brand-black'}`}>
                                ${totalCost.toLocaleString()}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Presupuesto Restante</span>
                            <span className="font-mono text-gray-400">${(budget - totalCost).toLocaleString()}</span>
                        </div>
                    </div>

                    {/* Projections */}
                    {selectedItems.length > 0 && (
                        <div className="mt-8 bg-brand-black text-white p-6 rounded-lg relative overflow-hidden">
                            <div className="relative z-10">
                                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Valor Proyectado (12m)</p>
                                <h2 className="font-mono text-3xl font-bold text-brand-gold mb-2">
                                    ${projectedValue.toLocaleString()}
                                </h2>
                                <div className="flex items-center gap-2 text-green-400 text-xs font-bold">
                                    <TrendingUp size={14} />
                                    <span>+{growth.toFixed(1)}% Crecimiento Est.</span>
                                </div>
                            </div>
                            {/* Decorative background blur */}
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-gold opacity-20 rounded-full blur-2xl"></div>
                        </div>
                    )}

                    {selectedItems.length > 0 && (
                        <Link to="/auth" className="w-full bg-brand-gold text-brand-black py-4 mt-6 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white hover:border hover:border-black transition-all">
                            <Save size={16} /> Crear cuenta para guardar
                        </Link>
                    )}
                </div>
            </div>

            {/* Selection Grid (Right) */}
            <div className="lg:col-span-8">
                {/* Brand Filter */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-2 hide-scrollbar">
                    {['All', 'Jordan', 'Yeezy', 'Nike', 'New Balance'].map(brand => (
                        <button
                            key={brand}
                            onClick={() => setBrandFilter(brand)}
                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors ${
                                brandFilter === brand 
                                ? 'bg-brand-black text-white' 
                                : 'bg-white border border-gray-200 text-gray-500 hover:border-black'
                            }`}
                        >
                            {brand}
                        </button>
                    ))}
                </div>

                {/* Selected Items Strip (if any) */}
                {selectedItems.length > 0 && (
                    <div className="mb-12">
                        <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Tu Selección</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedItems.map((item, idx) => (
                                <div key={`${item.id}-${idx}`} className="bg-white p-4 rounded border border-gray-200 flex gap-4 items-center animate-fade-in">
                                    <div className="w-16 h-16 bg-gray-50 rounded overflow-hidden flex-shrink-0">
                                        <img src={item.images[0]} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                        <p className="text-xs text-gray-500 font-mono">${item.price.toLocaleString()}</p>
                                    </div>
                                    <button onClick={() => removeItem(idx)} className="text-gray-400 hover:text-red-500 transition-colors">
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Products Grid */}
                <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Catálogo Disponible</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="bg-white group rounded-lg overflow-hidden border border-transparent hover:border-gray-200 hover:shadow-lg transition-all duration-300">
                            <div className="aspect-square bg-gray-50 relative">
                                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                                <button 
                                    onClick={() => addItem(product)}
                                    className="absolute bottom-4 right-4 bg-white text-black w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:bg-brand-gold transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase">{product.brand}</span>
                                    <span className="font-mono text-sm font-bold">${product.price.toLocaleString()}</span>
                                </div>
                                <h4 className="font-serif font-bold text-sm leading-tight line-clamp-2">{product.name}</h4>
                                <div className="mt-3 pt-3 border-t border-gray-50 flex justify-between items-center text-[10px] uppercase font-bold text-gray-400">
                                    <span className="flex items-center gap-1"><BarChart2 size={12} /> Volatilidad Baja</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  TrendingUp, LogOut, ShieldCheck, PieChart, ArrowUpRight, ArrowDownRight,
  Share2, Package
} from 'lucide-react';
import { StorageService } from '../services/storage';

export const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders'>('overview');

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" />;
  }

  // Get user's orders
  const orders = StorageService.getOrders().filter(o => o.user_id === user.id);

  // Mock portfolio for now (in real app, this would come from a 'portfolio_items' table)
  const portfolioItems = [
      {
          productName: 'Air Jordan 1 High Mocha',
          image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
          purchasePrice: 220,
          currentValue: 480,
          purchaseDate: '2023-01-15'
      }
  ];

  const totalValue = portfolioItems.reduce((acc, item) => acc + item.currentValue, 0);

  return (
    <div className="pt-24 min-h-screen bg-brand-offwhite">
        {/* Immersive Header */}
        <div className="relative h-80 bg-brand-black overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-brand-offwhite via-transparent to-black/30"></div>
            
            {/* User Meta (Top Right) */}
            <div className="absolute top-6 right-6 flex gap-3">
                 <button className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all">
                    Editar Perfil
                 </button>
                 <button onClick={logout} className="p-2 bg-red-500/80 backdrop-blur-md text-white rounded-full hover:bg-red-600 transition-all">
                    <LogOut size={16} />
                 </button>
            </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 -mt-32 relative z-10 pb-20">
            {/* Identity Card */}
            <div className="flex flex-col md:flex-row items-end gap-8 mb-12">
                <div className="relative">
                    <div className="w-40 h-40 rounded-full border-4 border-brand-offwhite overflow-hidden shadow-2xl bg-gray-200">
                        <img src={user.avatar_url || 'https://via.placeholder.com/150'} alt={user.full_name} className="w-full h-full object-cover" />
                    </div>
                    {user.verified && (
                        <div className="absolute bottom-2 right-2 bg-blue-500 text-white p-1.5 rounded-full border-2 border-brand-offwhite" title="Verified Collector">
                            <ShieldCheck size={16} />
                        </div>
                    )}
                </div>
                
                <div className="flex-1 pb-2">
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="font-serif font-bold text-4xl text-brand-black">{user.full_name}</h1>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                            user.tier === 'Patron' ? 'bg-brand-black text-brand-gold border-brand-gold' : 
                            'bg-gray-100 text-gray-600 border-gray-200'
                        }`}>
                            {user.tier}
                        </span>
                    </div>
                    <p className="text-sm opacity-60 font-mono mb-4">@{user.username} • {user.email}</p>
                </div>

                {/* Quick Stats */}
                <div className="flex gap-8 pb-4">
                     <div className="text-center">
                        <p className="font-mono font-bold text-2xl">{orders.length}</p>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">Pedidos</p>
                     </div>
                     <div className="text-center">
                        <p className="font-mono font-bold text-2xl text-brand-gold">{user.points}</p>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">WGK Pts</p>
                     </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-gray-200 mb-8 sticky top-24 bg-brand-offwhite z-20 pt-4">
                {[
                    { id: 'overview', label: 'Dashboard' },
                    { id: 'orders', label: 'Mis Pedidos' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-8 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors ${
                            activeTab === tab.id 
                            ? 'border-brand-black text-brand-black' 
                            : 'border-transparent text-gray-400 hover:text-black'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="animate-fade-in-up">
                
                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Stats */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Wealth Card */}
                            <div className="bg-brand-black text-white p-8 rounded-xl relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-64 h-64 bg-brand-gold opacity-10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                <div className="relative z-10">
                                    <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Valor Estimado de Colección</p>
                                    <div className="flex items-baseline gap-4">
                                        <h2 className="font-mono text-5xl font-bold">${totalValue.toLocaleString()}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ORDERS TAB */}
                {activeTab === 'orders' && (
                    <div className="space-y-6">
                        {orders.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-gray-500">No tienes pedidos recientes.</p>
                            </div>
                        ) : (
                            orders.map(order => (
                                <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-6">
                                    <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-4">
                                        <div>
                                            <span className="font-bold text-sm block">{order.order_number}</span>
                                            <span className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</span>
                                        </div>
                                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold uppercase">{order.status}</span>
                                    </div>
                                    <div className="space-y-3">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex gap-4">
                                                <div className="w-12 h-12 bg-gray-50 rounded overflow-hidden">
                                                    <img src={item.images[0]} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">{item.name}</p>
                                                    <p className="text-xs text-gray-500">Talla: {item.selectedSize.replace('US ', '')} x {item.quantity}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                                        <span className="text-sm font-bold">Total</span>
                                        <span className="font-mono font-bold">${order.total.toLocaleString()}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

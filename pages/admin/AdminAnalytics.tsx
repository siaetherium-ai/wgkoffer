
import React from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, Calendar, Download } from 'lucide-react';
import { StorageService } from '../../services/storage';

export const AdminAnalytics = () => {
  const data = StorageService.getAnalyticsData();
  
  // Mock Chart Data (Visual CSS Bars for simplicity/performance in this demo)
  const salesTrend = [45, 60, 75, 50, 80, 95, 85, 100, 120, 110, 130, 145];
  const maxVal = Math.max(...salesTrend);

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-black">Analytics Hub</h1>
          <p className="text-gray-500 text-sm mt-1">Visión estratégica del rendimiento de SneakerHub Pro.</p>
        </div>
        <div className="flex gap-3">
            <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
                <Calendar size={16} /> Últimos 30 días
            </button>
            <button className="bg-brand-navy text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-opacity-90">
                <Download size={16} /> Exportar Reporte
            </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><DollarSign size={20} /></div>
                <span className="flex items-center text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full"><ArrowUpRight size={12} /> +12.5%</span>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-wider font-bold">Ingresos Totales</p>
            <h3 className="text-2xl font-bold text-brand-black mt-1">${data.revenue.toLocaleString()}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-orange-50 text-brand-orange rounded-lg"><ShoppingBag size={20} /></div>
                <span className="flex items-center text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full"><ArrowUpRight size={12} /> +5.2%</span>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-wider font-bold">Pedidos</p>
            <h3 className="text-2xl font-bold text-brand-black mt-1">{data.orders}</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Users size={20} /></div>
                <span className="flex items-center text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded-full"><ArrowDownRight size={12} /> -2.1%</span>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-wider font-bold">Clientes Nuevos</p>
            <h3 className="text-2xl font-bold text-brand-black mt-1">128</h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-gray-50 text-gray-600 rounded-lg"><TrendingUp size={20} /></div>
                <span className="flex items-center text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">+0.4%</span>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-wider font-bold">Conversión</p>
            <h3 className="text-2xl font-bold text-brand-black mt-1">{data.conversionRate}%</h3>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-lg text-brand-black">Tendencia de Ventas (Anual)</h3>
              </div>
              <div className="h-64 flex items-end justify-between gap-4">
                  {salesTrend.map((val, i) => (
                      <div key={i} className="flex flex-col items-center flex-1 group">
                          <div 
                            className="w-full bg-brand-navy/10 rounded-t-sm relative transition-all duration-500 group-hover:bg-brand-orange" 
                            style={{height: `${(val/maxVal)*100}%`}}
                          >
                              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-brand-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                  ${val}k
                              </div>
                          </div>
                          <span className="text-[10px] text-gray-400 mt-2 font-mono uppercase">{['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'][i]}</span>
                      </div>
                  ))}
              </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-lg text-brand-black mb-6">Categorías Top</h3>
              <div className="space-y-6">
                  {[
                      { cat: 'High Tops', val: 75, color: 'bg-brand-orange' },
                      { cat: 'Runners', val: 45, color: 'bg-blue-500' },
                      { cat: 'Luxury', val: 30, color: 'bg-purple-500' },
                      { cat: 'Vintage', val: 20, color: 'bg-gray-500' }
                  ].map((item, i) => (
                      <div key={i}>
                          <div className="flex justify-between text-sm mb-2">
                              <span className="font-medium text-gray-700">{item.cat}</span>
                              <span className="font-bold">{item.val}%</span>
                          </div>
                          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full ${item.color}`} style={{width: `${item.val}%`}}></div>
                          </div>
                      </div>
                  ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                      <div>
                          <p className="text-xs text-gray-500 uppercase">Valor Inventario</p>
                          <p className="font-mono font-bold text-lg">${data.inventoryValue.toLocaleString()}</p>
                      </div>
                      <button className="text-brand-orange text-xs font-bold uppercase hover:underline">Ver Reporte Detallado</button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};
    
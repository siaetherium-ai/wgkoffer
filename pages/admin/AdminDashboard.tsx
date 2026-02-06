
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  ArrowRight, 
  DollarSign, 
  Package, 
  AlertTriangle, 
  ShoppingBag,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminService } from '../../services/admin';
import { DashboardMetric } from '../../types';
import { useRealtimeOrders, useRealtimeProducts } from '../../hooks/useRealtime';

export const AdminDashboard = () => {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('week');
  
  // REALTIME HOOKS
  const { orders } = useRealtimeOrders();
  const { products } = useRealtimeProducts();
  
  // Calculate Metrics Dynamiclly based on Realtime Data
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const lowStock = products.filter(p => p.sizes.some(s => s.stock < 5)).length;
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.sizes.reduce((s, si) => s + si.stock, 0)), 0);

  const metrics: DashboardMetric[] = [
      {
        label: 'Ventas Totales',
        value: `$${totalRevenue.toLocaleString()}`,
        change: 12.5,
        trend: 'up',
        period: 'total'
      },
      {
        label: 'Pedidos Pendientes',
        value: pendingOrders,
        change: pendingOrders > 5 ? -10 : 0,
        trend: pendingOrders > 5 ? 'down' : 'neutral',
        period: 'actuales'
      },
      {
        label: 'Valor Inventario',
        value: `$${(totalInventoryValue / 1000).toFixed(1)}k`,
        change: 5.2,
        trend: 'up',
        period: 'actual'
      },
      {
        label: 'Stock Bajo',
        value: lowStock,
        change: lowStock,
        trend: lowStock > 0 ? 'down' : 'up',
        period: 'productos'
      }
  ];

  const activity = orders.slice(0, 5).map(o => ({
      id: o.id,
      action: `Nuevo Pedido ${o.order_number}`,
      target: `$${o.total}`,
      user: o.customerName || 'Cliente',
      timestamp: new Date(o.created_at).toLocaleTimeString(),
      type: 'order'
  }));

  const chartData = AdminService.getSalesChartData(period === 'month' ? 'month' : 'week');
  const maxChartValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold uppercase text-gray-900 tracking-tight">Centro de Mando</h1>
            <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
          </div>
          <p className="text-gray-500 text-sm">Sincronización en tiempo real activa.</p>
        </div>
        
        <div className="flex gap-4 items-center">
            <Link 
              to="/admin/orders" 
              className="hidden md:flex bg-brand-black text-white px-4 py-2 text-xs font-bold uppercase rounded-md shadow-md hover:bg-gray-800 transition-colors items-center gap-2"
            >
              Ver Últimos Pedidos <ArrowRight size={14} />
            </Link>
            <div className="bg-white p-1 rounded-lg border border-gray-200 flex shadow-sm">
            {(['today', 'week', 'month'] as const).map((p) => (
                <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 text-xs font-bold uppercase rounded-md transition-all ${
                    period === p 
                    ? 'bg-brand-black text-white shadow-md' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
                >
                {p === 'today' ? 'Hoy' : p === 'week' ? 'Esta Semana' : 'Este Mes'}
                </button>
            ))}
            </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <MetricCard key={idx} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-lg text-gray-900">Rendimiento de Ventas</h3>
              <p className="text-xs text-gray-500">Ingresos brutos por {period === 'month' ? 'día' : 'día de la semana'}</p>
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-2xl text-brand-black">$12,450</p>
              <p className="text-xs text-green-600 font-bold flex items-center justify-end gap-1">
                <TrendingUp size={12} /> +12.5%
              </p>
            </div>
          </div>
          
          {/* Custom CSS Bar Chart */}
          <div className="h-64 w-full flex items-end justify-between gap-2 pt-8">
            {chartData.map((point, idx) => {
              const heightPercentage = (point.value / maxChartValue) * 100;
              return (
                <div key={idx} className="flex flex-col items-center flex-1 group relative">
                  {/* Tooltip */}
                  <div className="absolute -top-10 bg-black text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    ${point.value.toLocaleString()}
                  </div>
                  {/* Bar */}
                  <div 
                    className="w-full bg-gray-100 rounded-t-sm relative overflow-hidden group-hover:bg-gray-200 transition-colors"
                    style={{ height: '100%' }}
                  >
                    <div 
                      className="absolute bottom-0 w-full bg-brand-black transition-all duration-1000 ease-out rounded-t-sm group-hover:bg-brand-red"
                      style={{ height: `${heightPercentage}%` }}
                    />
                  </div>
                  {/* Label */}
                  <span className="text-[10px] text-gray-400 mt-2 font-medium truncate w-full text-center">
                    {point.date}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-900">Actividad en Vivo</h3>
            <div className="flex items-center gap-1 text-red-500 animate-pulse text-xs font-bold uppercase">
                <Activity size={14} /> LIVE
            </div>
          </div>
          
          <div className="space-y-6">
            {activity.map((item, idx) => (
              <div key={item.id} className="flex gap-4 relative animate-fade-in-up">
                {/* Connector Line */}
                {idx !== activity.length - 1 && (
                  <div className="absolute left-[15px] top-8 bottom-[-24px] w-0.5 bg-gray-100"></div>
                )}
                
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white shadow-sm
                  ${item.type === 'order' ? 'bg-blue-100 text-blue-600' : ''}
                `}>
                  <ShoppingBag size={14} />
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-bold text-gray-900">{item.action}</p>
                    <span className="text-[10px] text-gray-400">{item.timestamp}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{item.target}</p>
                  <p className="text-[10px] text-gray-400 mt-1">por {item.user}</p>
                </div>
              </div>
            ))}
          </div>
          
          <Link to="/admin/orders" className="w-full mt-6 text-xs font-bold text-center text-gray-500 hover:text-black flex items-center justify-center gap-1 py-2 hover:bg-gray-50 rounded transition-colors">
            Ver historial completo <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ metric: DashboardMetric }> = ({ metric }) => {
  const isPositive = metric.trend === 'up';
  const isGood = metric.label.includes('Bajo') ? !isPositive : isPositive;
  
  const iconMap: Record<string, React.ReactNode> = {
    'Ventas Totales': <DollarSign size={20} />,
    'Valor Inventario': <Package size={20} />,
    'Pedidos Pendientes': <ShoppingBag size={20} />,
    'Stock Bajo': <AlertTriangle size={20} />,
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-lg ${
            metric.label.includes('Bajo') ? 'bg-orange-50 text-orange-600' : 
            metric.label.includes('Ventas') ? 'bg-green-50 text-green-600' :
            'bg-gray-50 text-gray-600'
        }`}>
          {iconMap[metric.label] || <TrendingUp size={20} />}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${
          isGood ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
        }`}>
          {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {Math.abs(metric.change)}%
        </span>
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
      <p className="text-xs text-gray-500 font-medium">{metric.label}</p>
      <p className="text-[10px] text-gray-400 mt-2">vs {metric.period}</p>
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Clock, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { StorageService } from '../../services/storage';
import { Order, OrderStatus } from '../../types';
import { useRealtimeOrders } from '../../hooks/useRealtime';

const COLUMNS: { id: OrderStatus; label: string; color: string }[] = [
  { id: 'pending', label: 'Pendiente Pago', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'processing', label: 'Procesando', color: 'bg-blue-100 text-blue-800' },
  { id: 'quality_check', label: 'Control Calidad', color: 'bg-purple-100 text-purple-800' },
  { id: 'shipped', label: 'Enviado', color: 'bg-indigo-100 text-indigo-800' },
  { id: 'delivered', label: 'Entregado', color: 'bg-green-100 text-green-800' }
];

export const AdminOrders = () => {
  const { orders: realtimeOrders } = useRealtimeOrders();
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [draggedOrderId, setDraggedOrderId] = useState<string | null>(null);

  useEffect(() => {
    // Sync with realtime hook or initial storage
    if (realtimeOrders.length > 0) {
        setOrders(realtimeOrders);
    } else {
        setOrders(StorageService.getOrders());
    }
  }, [realtimeOrders]);

  const handleDragStart = (e: React.DragEvent, orderId: string) => {
    e.dataTransfer.setData('orderId', orderId);
    setDraggedOrderId(orderId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
  };

  const handleDrop = (e: React.DragEvent, status: OrderStatus) => {
    e.preventDefault();
    const orderId = e.dataTransfer.getData('orderId');
    if (orderId) {
      updateOrderStatus(orderId, status);
    }
    setDraggedOrderId(null);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    StorageService.updateOrderStatus(orderId, status);
    // Optimistic update
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const filteredOrders = orders.filter(order => 
    order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (order.customerName || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Tablero de Pedidos</h1>
          <p className="text-gray-500 text-sm">Gestión visual del flujo de órdenes (Kanban).</p>
        </div>
        
        <div className="flex gap-3">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar pedido..." 
                className="pl-9 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-brand-black w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="bg-white border border-gray-200 px-3 py-2 rounded text-gray-600 hover:bg-gray-50">
              <Filter size={18} />
           </button>
           <button className="bg-brand-black text-white px-4 py-2 rounded text-sm font-bold uppercase tracking-wider hover:bg-gray-800 flex items-center gap-2">
              <Download size={16} /> Exportar
           </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <div className="flex gap-6 h-full min-w-max px-1">
          {COLUMNS.map(column => {
            const columnOrders = filteredOrders.filter(o => o.status === column.id || (column.id === 'pending' && o.status === 'payment_verified')); // Group similar stats
            
            return (
              <div 
                key={column.id}
                className="w-80 flex flex-col bg-gray-50/50 rounded-xl border border-gray-200 h-full"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-xl sticky top-0 z-10">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${column.color.replace('text-', 'bg-').split(' ')[0]}`}></span>
                    <h3 className="font-bold text-sm text-gray-700 uppercase tracking-wide">{column.label}</h3>
                  </div>
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-bold">
                    {columnOrders.length}
                  </span>
                </div>

                {/* Drop Zone / List */}
                <div className="flex-1 p-3 overflow-y-auto space-y-3 custom-scrollbar">
                  {columnOrders.map(order => (
                    <div
                      key={order.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, order.id)}
                      className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all group relative border-l-4 border-l-transparent hover:border-l-brand-gold"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-xs font-bold text-gray-500">{order.order_number}</span>
                        <span className="text-[10px] text-gray-400">{new Date(order.created_at).toLocaleDateString()}</span>
                      </div>
                      
                      <div className="mb-3">
                        <h4 className="font-bold text-sm text-gray-900">{order.customerName}</h4>
                        <p className="text-xs text-gray-500 truncate">{order.items.length} items • ${order.total.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                         {order.items.slice(0, 3).map((item, idx) => (
                             <img key={idx} src={item.images[0]} className="w-6 h-6 rounded-full border border-gray-100 object-cover bg-gray-50" />
                         ))}
                         {order.items.length > 3 && <span className="text-[10px] text-gray-400">+{order.items.length - 3}</span>}
                      </div>

                      {/* Quick Actions (Hover) */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1 hover:bg-gray-100 rounded">
                              <MoreHorizontal size={14} className="text-gray-400" />
                          </button>
                      </div>
                      
                      {/* Status Specific Warning */}
                      {column.id === 'pending' && (
                          <div className="mt-3 flex items-center gap-1 text-[10px] text-orange-600 bg-orange-50 px-2 py-1 rounded">
                              <AlertCircle size={12} /> Verificar Pago
                          </div>
                      )}
                    </div>
                  ))}
                  
                  {columnOrders.length === 0 && (
                      <div className="h-24 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                          Arrastrar aquí
                      </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

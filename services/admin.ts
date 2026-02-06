


import { Order, ActivityLog, SalesDataPoint, DashboardMetric, CartItem, OrderStatus } from '../types';
import { StorageService } from './storage';

// Helper for initial seed only
const getMockItems = (count: number): CartItem[] => {
  // Use simple objects for seeding to avoid circular deps during init
  return Array(count).fill({
      id: 'mock-1',
      name: 'Air Jordan 1 Mock',
      brand: 'Jordan',
      price: 200,
      base_price: 200, // Add base_price for consistency
      images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800'],
      sizes: [],
      condition: 'New',
      color: 'Red',
      sku: 'MOCK-001',
      release_date: '2023-01-01', // fix date prop name
      description: 'Mock Item',
      selectedSize: 'US 9',
      quantity: 1,
      // Add missing Product properties to satisfy interface
      slug: 'mock-slug',
      category: 'Mock',
      market_value: 200,
      price_history: [],
      status: 'active',
      is_featured: false,
      trending_score: 0,
      authenticity_score: 100,
      variants: [],
      tags: [],
      created_at: '',
      updated_at: ''
  });
};

export const AdminService = {
  
  // Calculate REAL metrics based on current StorageService state
  getDashboardMetrics: (period: 'today' | 'week' | 'month'): DashboardMetric[] => {
    const products = StorageService.getProducts();
    const orders = StorageService.getOrders();
    
    const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.sizes.reduce((s, size) => s + size.stock, 0)), 0);
    const lowStockCount = products.filter(p => p.sizes.some(s => s.stock > 0 && s.stock < 3)).length;
    
    // Calculate sales based on orders in storage
    const now = new Date();
    let salesTotal = 0;
    let pendingCount = 0;

    orders.forEach(order => {
        const orderDate = new Date(order.created_at);
        let include = false;
        
        if (period === 'today') {
            include = orderDate.toDateString() === now.toDateString();
        } else if (period === 'week') {
            const lastWeek = new Date(now);
            lastWeek.setDate(now.getDate() - 7);
            include = orderDate >= lastWeek;
        } else {
            const lastMonth = new Date(now);
            lastMonth.setDate(now.getDate() - 30);
            include = orderDate >= lastMonth;
        }

        if (include) {
            salesTotal += order.total;
        }
        
        if (order.status === 'pending' || order.status === 'processing') {
            pendingCount++;
        }
    });

    return [
      {
        label: 'Ventas Totales',
        value: `$${salesTotal.toLocaleString()}`,
        change: 12.5, // Mock trend for demo
        trend: 'up',
        period: period
      },
      {
        label: 'Valor Inventario',
        value: `$${(totalInventoryValue / 1000).toFixed(1)}k`,
        change: -2.4,
        trend: 'down',
        period: 'vs ayer'
      },
      {
        label: 'Pedidos Activos',
        value: pendingCount,
        change: 0,
        trend: 'neutral',
        period: 'actuales'
      },
      {
        label: 'Stock Crítico',
        value: lowStockCount,
        change: 5.2,
        trend: 'up', 
        period: 'productos'
      }
    ];
  },

  getRecentActivity: (): ActivityLog[] => {
    const orders = StorageService.getOrders().slice(0, 5);
    return orders.map(o => ({
        id: `act-${o.id}`,
        action: `Nuevo Pedido #${o.id.substring(0,6)}`,
        target: `$${o.total} - ${o.customerName}`,
        user: 'Web',
        timestamp: o.created_at,
        type: 'order'
    }));
  },

  getSalesChartData: (period: 'week' | 'month'): SalesDataPoint[] => {
    const data: SalesDataPoint[] = [];
    const days = period === 'week' ? 7 : 30;
    const now = new Date();
    
    // Generate realistic looking graph
    for (let i = days; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      data.push({
        date: period === 'week' ? d.toLocaleDateString('es-ES', { weekday: 'short' }) : d.getDate().toString(),
        value: Math.floor(Math.random() * 4000) + 1000
      });
    }
    return data;
  },

  // Used for Initial Seeding ONLY
  getAllOrders: (): Order[] => {
    const today = new Date().toISOString();
    const yesterday = new Date(Date.now() - 86400000).toISOString();
    
    // Seed Data
    return [
      { 
          id: '1025', 
          user_id: 'u1',
          order_number: 'WGK-1025',
          customerName: 'Luis Torres', 
          customerEmail: 'luis@gmail.com', 
          shipping_address: { firstName: 'Luis', lastName: 'Torres', email: 'luis@gmail.com', address: '123 Calle Sol', city: 'San Juan', country: 'Puerto Rico', zip: '00901'},
          total: 550, 
          subtotal: 535,
          tax_amount: 0,
          shipping_amount: 15,
          discount_amount: 0,
          status: 'pending' as OrderStatus, 
          created_at: today,
          updated_at: today, 
          items: getMockItems(1), 
          payment_method: 'PayPal',
          payment_status: 'paid',
          currency: 'USD'
      },
      { 
          id: '1024', 
          user_id: 'u2',
          order_number: 'WGK-1024',
          customerName: 'Carlos Rivera', 
          customerEmail: 'carlos@gmail.com', 
          shipping_address: { firstName: 'Carlos', lastName: 'Rivera', email: 'carlos@gmail.com', address: '456 Ave Ponce', city: 'Ponce', country: 'Puerto Rico', zip: '00716'},
          total: 450, 
          subtotal: 450,
          tax_amount: 0,
          shipping_amount: 0,
          discount_amount: 0,
          status: 'processing' as OrderStatus, 
          created_at: today,
          updated_at: today, 
          items: getMockItems(1), 
          payment_method: 'PayPal',
          payment_status: 'paid',
          currency: 'USD' 
      },
      { 
          id: '1023', 
          user_id: 'u3',
          order_number: 'WGK-1023',
          customerName: 'Maria Sanchez', 
          customerEmail: 'maria@outlook.com', 
          shipping_address: { firstName: 'Maria', lastName: 'Sanchez', email: 'maria@outlook.com', address: '789 Calle Luna', city: 'Miami', country: 'United States', zip: '33101'},
          total: 1250, 
          subtotal: 1250,
          tax_amount: 0,
          shipping_amount: 0,
          discount_amount: 0,
          status: 'shipped' as OrderStatus, 
          created_at: yesterday,
          updated_at: yesterday, 
          items: getMockItems(2), 
          payment_method: 'Card',
          payment_status: 'paid',
          currency: 'USD' 
      }
    ];
  }
};

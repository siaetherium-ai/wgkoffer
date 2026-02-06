
import { Product, CommunityPost, Order, CartItem, Profile } from '../types';

// Mock Supabase Payload Structure
interface RealtimePayload<T> {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new: T;
  old?: T;
  table: string;
}

type SubscriptionCallback = (payload: RealtimePayload<any>) => void;

class RealtimeSyncManager {
  private subscriptions: Map<string, SubscriptionCallback[]> = new Map();
  private broadcast: BroadcastChannel;

  constructor() {
    this.broadcast = new BroadcastChannel('wgk_realtime_db');
    this.init();
  }

  private init() {
    // Listen to local tab events
    window.addEventListener('wgk:db:change', (e: any) => {
      this.handleEvent(e.detail);
    });

    // Listen to other tabs
    this.broadcast.onmessage = (e) => {
      this.handleEvent(e.data);
    };
  }

  private handleEvent(data: any) {
    const { table, event, new: newData, old: oldData } = data;
    const payload: RealtimePayload<any> = {
      eventType: event,
      new: newData,
      old: oldData,
      table
    };

    // Emit to specific table subscribers
    this.emit(`${table}:change`, payload);
    this.emit(`${table}:${event.toLowerCase()}`, payload);

    // Specific business logic events
    if (table === 'products' && event === 'UPDATE') {
        this.emit('products:update', payload);
        // Stock check
        const newStock = newData.sizes?.reduce((sum: number, s: any) => sum + s.stock, 0) || 0;
        const oldStock = oldData.sizes?.reduce((sum: number, s: any) => sum + s.stock, 0) || 0;
        if (newStock !== oldStock) {
            this.emit('stock:update', { productId: newData.id, newStock, oldStock });
        }
    }

    if (table === 'orders' && event === 'INSERT') {
        this.emit('admin:new-order', newData);
    }

    if (table === 'community_posts') {
        if (event === 'INSERT') this.emit('community:new-post', newData);
        if (event === 'UPDATE') this.emit('community:post-updated', newData);
    }
  }

  // Subscription Methods
  public on(event: string, callback: SubscriptionCallback) {
    const callbacks = this.subscriptions.get(event) || [];
    callbacks.push(callback);
    this.subscriptions.set(event, callbacks);
  }

  public off(event: string, callback: SubscriptionCallback) {
    const callbacks = this.subscriptions.get(event) || [];
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
      this.subscriptions.set(event, callbacks);
    }
  }

  private emit(event: string, payload: any) {
    const callbacks = this.subscriptions.get(event) || [];
    callbacks.forEach(cb => cb(payload));
  }

  // --- Convenience Methods for specific scopes ---
  
  public subscribeToProductUpdates(callback: (product: Product) => void) {
      this.on('products:update', (payload) => callback(payload.new));
  }

  public subscribeToStockUpdates(callback: (data: {productId: string, newStock: number}) => void) {
      this.on('stock:update', (data: any) => callback(data));
  }

  public subscribeToNewOrders(callback: (order: Order) => void) {
      this.on('admin:new-order', (order: any) => callback(order));
  }
}

export const realtimeManager = new RealtimeSyncManager();

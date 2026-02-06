
import { useState, useEffect } from 'react';

type OperationType = 'INSERT' | 'UPDATE' | 'DELETE';

interface PendingUpdate {
  id: string;
  table: string;
  operation: OperationType;
  data: any;
  timestamp: number;
}

class OptimisticUpdateManager {
  private pendingUpdates: Map<string, PendingUpdate> = new Map();
  private listeners: Map<string, Function[]> = new Map();

  applyOptimisticUpdate(table: string, operation: OperationType, data: any) {
    const updateId = `opt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const update: PendingUpdate = {
      id: updateId,
      table,
      operation,
      data,
      timestamp: Date.now()
    };

    this.pendingUpdates.set(updateId, update);
    this.emit(`optimistic:${table}`, update);
    return updateId;
  }

  confirmUpdate(updateId: string) {
    if (this.pendingUpdates.has(updateId)) {
        this.pendingUpdates.delete(updateId);
        // Could emit 'confirmed' event if needed
    }
  }

  revertUpdate(updateId: string) {
    const update = this.pendingUpdates.get(updateId);
    if (update) {
        this.pendingUpdates.delete(updateId);
        this.emit(`revert:${update.table}`, update);
    }
  }

  on(event: string, callback: Function) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.push(callback);
    this.listeners.set(event, callbacks);
  }

  off(event: string, callback: Function) {
    const callbacks = this.listeners.get(event) || [];
    const idx = callbacks.indexOf(callback);
    if(idx > -1) callbacks.splice(idx, 1);
  }

  private emit(event: string, data: any) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach(cb => cb(data));
  }
}

export const optimisticManager = new OptimisticUpdateManager();

export function useOptimisticUpdate<T>(table: string, initialData: T[]) {
    const [data, setData] = useState<T[]>(initialData);

    useEffect(() => {
        const handleOptimistic = (update: PendingUpdate) => {
            if (update.operation === 'INSERT') {
                setData(prev => [update.data, ...prev]);
            } else if (update.operation === 'UPDATE') {
                setData(prev => prev.map(item => (item as any).id === update.data.id ? { ...item, ...update.data } : item));
            } else if (update.operation === 'DELETE') {
                setData(prev => prev.filter(item => (item as any).id !== update.data.id));
            }
        };

        const handleRevert = (update: PendingUpdate) => {
            // Simplification: Reverting means reloading or undoing the exact change. 
            // For this mock, we might just assume success mostly.
            // A real implementation would rollback state.
            console.log('Reverting optimistic update:', update.id);
        };

        optimisticManager.on(`optimistic:${table}`, handleOptimistic);
        optimisticManager.on(`revert:${table}`, handleRevert);

        return () => {
            optimisticManager.off(`optimistic:${table}`, handleOptimistic);
            optimisticManager.off(`revert:${table}`, handleRevert);
        };
    }, [table]);

    return { data, setData };
}

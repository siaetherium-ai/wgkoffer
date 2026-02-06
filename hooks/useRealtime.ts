
import { useState, useEffect } from 'react';
import { realtimeManager } from '../services/realtime';
import { StorageService } from '../services/storage';
import { Product, Order, CommunityPost, CartItem } from '../types';

export function useRealtimeProducts() {
  const [products, setProducts] = useState<Product[]>(StorageService.getProducts());

  useEffect(() => {
    // Initial Load
    setProducts(StorageService.getProducts());

    const handleUpdate = (payload: any) => {
        setProducts(prev => {
            const exists = prev.find(p => p.id === payload.new.id);
            if (exists) {
                return prev.map(p => p.id === payload.new.id ? payload.new : p);
            }
            // If new product inserted
            if (payload.eventType === 'INSERT') return [payload.new, ...prev];
            return prev;
        });
    };

    realtimeManager.on('products:change', handleUpdate);
    return () => realtimeManager.off('products:change', handleUpdate);
  }, []);

  return { products };
}

export function useRealtimeOrders() {
  const [orders, setOrders] = useState<Order[]>(StorageService.getOrders());

  useEffect(() => {
    setOrders(StorageService.getOrders());

    const handleUpdate = (payload: any) => {
        if (payload.eventType === 'INSERT') {
            setOrders(prev => [payload.new, ...prev]);
        } else if (payload.eventType === 'UPDATE') {
            setOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new : o));
        }
    };

    realtimeManager.on('orders:change', handleUpdate);
    return () => realtimeManager.off('orders:change', handleUpdate);
  }, []);

  return { orders };
}

export function useRealtimeCommunity() {
  const [posts, setPosts] = useState<CommunityPost[]>(StorageService.getCommunityPosts());

  useEffect(() => {
    setPosts(StorageService.getCommunityPosts());

    const handleNewPost = (post: any) => {
        // Need to join author data which is not in the raw event usually, but our mock storage sends robust objects sometimes
        // For simulation, we re-fetch to be safe or use what's sent
        const fullPost = { ...post, author: StorageService.getUser(post.user_id) }; 
        setPosts(prev => [fullPost, ...prev]);
    };

    const handleUpdate = (post: any) => {
         const fullPost = { ...post, author: StorageService.getUser(post.user_id) };
         setPosts(prev => prev.map(p => p.id === post.id ? fullPost : p));
    };

    realtimeManager.on('community:new-post', handleNewPost);
    realtimeManager.on('community:post-updated', handleUpdate);

    return () => {
        realtimeManager.off('community:new-post', handleNewPost);
        realtimeManager.off('community:post-updated', handleUpdate);
    };
  }, []);

  return { posts };
}



import React, { useState, useEffect } from 'react';
import { StorageService } from '../../services/storage';
import { CommunityPost } from '../../types';
import { Eye, EyeOff, Trash2, Pin, MessageSquare, Heart, AlertTriangle } from 'lucide-react';

export const AdminCommunity = () => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);

  const refreshPosts = () => {
    setPosts(StorageService.getCommunityPosts());
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  const handleToggleHide = (id: string) => {
    StorageService.togglePostVisibility(id);
    refreshPosts();
  };

  const handleTogglePin = (id: string) => {
    StorageService.togglePostPin(id);
    refreshPosts();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar post permanentemente?')) {
        StorageService.deletePost(id);
        refreshPosts();
    }
  };

  return (
    <div className="animate-fade-in pb-12">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Moderación</h1>
                <p className="text-gray-500 text-sm">Gestión de contenido de la comunidad.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
            {posts.map(post => (
                <div key={post.id} className={`bg-white border rounded-lg p-6 flex gap-6 ${post.is_hidden ? 'opacity-60 border-red-200 bg-red-50' : 'border-gray-200'}`}>
                    {post.image_urls && post.image_urls.length > 0 && (
                        <div className="w-32 h-32 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                            <img src={post.image_urls[0]} className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <img src={post.author?.avatar_url || 'https://via.placeholder.com/40'} className="w-6 h-6 rounded-full" />
                                <span className="font-bold text-sm">{post.author?.full_name}</span>
                                <span className="text-xs text-gray-400">• {new Date(post.created_at).toLocaleDateString()}</span>
                                {post.is_pinned && <span className="text-[10px] bg-brand-gold text-black px-1.5 rounded font-bold">PINNED</span>}
                                {post.is_hidden && <span className="text-[10px] bg-red-600 text-white px-1.5 rounded font-bold">HIDDEN</span>}
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handleTogglePin(post.id)}
                                    className={`p-2 rounded hover:bg-gray-100 ${post.is_pinned ? 'text-brand-gold' : 'text-gray-400'}`}
                                    title="Fijar"
                                >
                                    <Pin size={16} />
                                </button>
                                <button 
                                    onClick={() => handleToggleHide(post.id)}
                                    className={`p-2 rounded hover:bg-gray-100 ${post.is_hidden ? 'text-red-500' : 'text-gray-400'}`}
                                    title={post.is_hidden ? "Mostrar" : "Ocultar"}
                                >
                                    {post.is_hidden ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                                <button 
                                    onClick={() => handleDelete(post.id)}
                                    className="p-2 rounded hover:bg-red-50 text-red-500"
                                    title="Eliminar"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        
                        <p className="text-gray-800 text-sm mb-4">{post.content}</p>
                        
                        <div className="flex gap-4 text-xs text-gray-500 font-bold uppercase tracking-wider border-t border-gray-100 pt-3">
                            <span className="flex items-center gap-1"><Heart size={14} /> {post.like_count}</span>
                            <span className="flex items-center gap-1"><MessageSquare size={14} /> {post.comment_count}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

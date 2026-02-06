
import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageSquare, Share2, Image as ImageIcon, Send, MoreHorizontal, Pin, BarChart2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CommunityPost, PostComment } from '../types';

const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const CommunityPage = () => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const { user, isAuthenticated } = useAuth();
  
  // Create Post State
  const [postType, setPostType] = useState<'text' | 'image' | 'poll'>('text');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  // Comment State
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [activePostComments, setActivePostComments] = useState<PostComment[]>([]);
  const [commentContent, setCommentContent] = useState('');

  const refreshPosts = () => {
    const allPosts = StorageService.getCommunityPosts().filter(p => !p.is_hidden);
    setPosts(allPosts);
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  const loadComments = (postId: string) => {
      const comments = StorageService.getPostComments(postId);
      setActivePostComments(comments);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !user) {
        alert('Debes iniciar sesión para publicar.');
        return;
    }
    if (!newPostContent.trim()) return;

    setIsPosting(true);
    
    setTimeout(() => {
        StorageService.createPost({
            user_id: user.id,
            content: newPostContent,
            image_urls: newPostImage ? [newPostImage] : [],
            post_type: postType,
            hashtags: []
        });
        
        setNewPostContent('');
        setNewPostImage('');
        setPostType('text');
        setIsPosting(false);
        refreshPosts();
    }, 800);
  };

  const handleLike = (postId: string) => {
    if (!isAuthenticated) return alert('Inicia sesión para dar like.');
    StorageService.toggleLikePost(postId, user!.id);
    refreshPosts();
  };

  const handleToggleComments = (postId: string) => {
      if (activeCommentPostId === postId) {
          setActiveCommentPostId(null);
      } else {
          setActiveCommentPostId(postId);
          loadComments(postId);
      }
  };

  const handleCommentSubmit = (postId: string) => {
    if (!isAuthenticated || !user) return alert('Inicia sesión para comentar.');
    if (!commentContent.trim()) return;

    StorageService.addCommentToPost(postId, {
        user_id: user.id,
        content: commentContent
    });

    setCommentContent('');
    loadComments(postId);
    refreshPosts(); // Update comment count
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-offwhite">
        
        {/* Header */}
        <div className="bg-brand-black text-white py-16 px-6">
             <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
                <span className="text-brand-gold font-mono text-sm tracking-widest uppercase mb-4 block">Sneaker Culture PR</span>
                <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6">COMMUNITY HUB</h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
                    Conecta con coleccionistas, comparte tus WDYWT, discute lanzamientos y mantente al día.
                </p>
             </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
            <div className="flex flex-col lg:flex-row gap-12">
                
                {/* Left Sidebar */}
                <div className="lg:w-1/4 space-y-8 hidden lg:block">
                     <div className="bg-white p-6 shadow-sm border border-gray-100 rounded-lg sticky top-32">
                        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                            <div className="w-12 h-12 bg-gray-100 rounded-full overflow-hidden">
                                {isAuthenticated ? <img src={user?.avatar_url} className="w-full h-full object-cover"/> : <div className="w-full h-full bg-brand-black"></div>}
                            </div>
                            <div>
                                <p className="font-bold text-sm">{isAuthenticated ? user?.full_name : 'Invitado'}</p>
                                <p className="text-xs text-gray-500">@{isAuthenticated ? user?.username : 'guest'}</p>
                                {user?.verified && <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 rounded font-bold mt-1 inline-block">Verificado</span>}
                            </div>
                        </div>

                        <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Tendencias</h3>
                        <div className="flex flex-wrap gap-2">
                            {['#Jordan1', '#Yeezy', '#BadBunny', '#PRSneakers', '#Restock', '#WDYWT'].map((tag) => (
                                <span key={tag} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-brand-black hover:text-white cursor-pointer transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        
                        {!isAuthenticated && (
                            <Link to="/auth" className="block w-full text-center mt-8 bg-brand-gold text-brand-black py-2 rounded font-bold text-xs uppercase">
                                Únete Ahora
                            </Link>
                        )}
                     </div>
                </div>

                {/* Main Feed */}
                <div className="lg:w-2/4 space-y-6">
                    {/* Create Post Widget */}
                    {isAuthenticated && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <div className="flex gap-4">
                                <img src={user?.avatar_url} alt={user?.full_name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                                <div className="flex-1">
                                    <textarea 
                                        value={newPostContent}
                                        onChange={(e) => setNewPostContent(e.target.value)}
                                        placeholder="¿Qué estás pensando?" 
                                        className="w-full bg-gray-50 border border-transparent rounded-lg p-3 text-sm focus:bg-white focus:border-gray-200 focus:outline-none transition-all resize-none h-24"
                                    />
                                    
                                    {postType === 'image' && (
                                        <div className="mt-2 animate-fade-in">
                                            {newPostImage ? (
                                                <div className="relative rounded-lg overflow-hidden h-40 w-full bg-gray-100">
                                                    <img src={newPostImage} alt="Preview" className="w-full h-full object-cover" />
                                                    <button onClick={() => setNewPostImage('')} className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full text-xs">✕</button>
                                                </div>
                                            ) : (
                                                <div className="flex gap-2">
                                                    <input 
                                                        type="text" 
                                                        placeholder="URL de la imagen..."
                                                        className="flex-1 border p-2 text-xs rounded"
                                                        onBlur={(e) => setNewPostImage(e.target.value)}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center mt-3">
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => setPostType('image')}
                                                className={`flex items-center gap-1 text-xs font-bold transition-colors ${postType === 'image' ? 'text-brand-gold' : 'text-gray-400 hover:text-black'}`}
                                            >
                                                <ImageIcon size={16} /> FOTO
                                            </button>
                                            <button 
                                                onClick={() => setPostType('poll')}
                                                className={`flex items-center gap-1 text-xs font-bold transition-colors ${postType === 'poll' ? 'text-brand-gold' : 'text-gray-400 hover:text-black'}`}
                                            >
                                                <BarChart2 size={16} /> ENCUESTA
                                            </button>
                                        </div>
                                        <button 
                                            onClick={handleCreatePost}
                                            disabled={!newPostContent.trim() || isPosting}
                                            className="bg-brand-black text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-brand-gold hover:text-black transition-colors disabled:opacity-50"
                                        >
                                            {isPosting ? 'Publicando...' : 'Publicar'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Posts List */}
                    {posts.map((post) => (
                        <div key={post.id} className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden group">
                            <div className="p-4 flex items-start gap-3">
                                <img src={post.author?.avatar_url || 'https://via.placeholder.com/40'} alt={post.author?.full_name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-sm text-brand-black flex items-center gap-2">
                                                {post.author?.full_name}
                                                <span className="text-gray-400 font-normal">@{post.author?.username}</span>
                                                {post.is_pinned && <Pin size={12} className="text-brand-gold fill-brand-gold" />}
                                                {post.author?.verified && <ShieldCheck size={12} className="text-blue-500 fill-blue-500" />}
                                            </h4>
                                            <p className="text-[10px] text-gray-400">{formatDate(post.created_at)}</p>
                                        </div>
                                        <button className="text-gray-300 hover:text-black">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </div>
                                    
                                    <div className="mt-3">
                                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
                                    </div>
                                </div>
                            </div>

                            {post.image_urls && post.image_urls.length > 0 && (
                                <div className="w-full bg-gray-50 max-h-[500px] overflow-hidden flex items-center justify-center">
                                    <img src={post.image_urls[0]} alt="Post content" className="w-full object-cover" />
                                </div>
                            )}

                            {/* Interaction Bar */}
                            <div className="px-4 py-3 border-t border-gray-50 flex items-center justify-between">
                                <div className="flex gap-4">
                                    <button 
                                        onClick={() => handleLike(post.id)}
                                        className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors hover:text-red-500 text-gray-500`}
                                    >
                                        <Heart size={18} />
                                        {post.like_count > 0 && post.like_count}
                                    </button>
                                     <button 
                                        onClick={() => handleToggleComments(post.id)}
                                        className="flex items-center gap-1.5 text-gray-500 hover:text-blue-500 transition-colors text-xs font-bold uppercase tracking-wider"
                                    >
                                        <MessageSquare size={18} /> {post.comment_count > 0 && post.comment_count}
                                    </button>
                                </div>
                                <button className="text-gray-400 hover:text-black">
                                    <Share2 size={18} />
                                </button>
                            </div>

                            {/* Comments Section */}
                            {activeCommentPostId === post.id && (
                                <div className="bg-gray-50 p-4 border-t border-gray-100">
                                    {/* List comments */}
                                    <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                        {activePostComments.length > 0 ? activePostComments.map(comment => (
                                            <div key={comment.id} className="flex gap-2">
                                                <img src={comment.author?.avatar_url} className="w-6 h-6 rounded-full object-cover mt-1" />
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-gray-200 shadow-sm flex-1">
                                                    <div className="flex justify-between items-baseline mb-1">
                                                        <span className="font-bold text-xs">{comment.author?.username}</span>
                                                        <span className="text-[9px] text-gray-400">{formatDate(comment.created_at)}</span>
                                                    </div>
                                                    <p className="text-xs text-gray-700">{comment.content}</p>
                                                </div>
                                            </div>
                                        )) : (
                                            <p className="text-center text-xs text-gray-400 italic">Se el primero en comentar.</p>
                                        )}
                                    </div>

                                    {/* Add Comment Input */}
                                    {isAuthenticated && (
                                        <div className="flex gap-2 items-center">
                                            <input 
                                                type="text" 
                                                value={commentContent}
                                                onChange={(e) => setCommentContent(e.target.value)}
                                                placeholder="Escribe un comentario..." 
                                                className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-brand-black"
                                                onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                                            />
                                            <button 
                                                onClick={() => handleCommentSubmit(post.id)}
                                                disabled={!commentContent.trim()}
                                                className="bg-brand-black text-white p-2 rounded-full hover:bg-brand-gold disabled:opacity-50 transition-colors"
                                            >
                                                <Send size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Sidebar - Events */}
                <div className="lg:w-1/4 hidden lg:block">
                     <div className="bg-brand-black text-white p-6 rounded-lg sticky top-32">
                        <h3 className="font-serif font-bold text-lg mb-6 text-brand-gold">WGK EVENTS</h3>
                        <div className="space-y-6">
                            <div className="border-b border-gray-800 pb-4">
                                <span className="text-xs text-brand-gold font-mono block mb-1">NOV 24 • 7:00 PM</span>
                                <h4 className="font-bold text-sm">Sneaker Night San Juan</h4>
                                <p className="text-xs text-gray-400 mt-1">Networking para coleccionistas. Barra abierta.</p>
                            </div>
                            <div>
                                <span className="text-xs text-brand-gold font-mono block mb-1">DEC 01 • 10:00 AM</span>
                                <h4 className="font-bold text-sm">Yeezy Slide Restock</h4>
                                <p className="text-xs text-gray-400 mt-1">Online Only. First come, first served.</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
};

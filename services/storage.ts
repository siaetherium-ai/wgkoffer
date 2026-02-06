
import { Product, Profile, CommunityPost, PostComment, PostLike, Order, CartItem, ProductVariant, OrderStatus, SupportTicket, TicketMessage, AnalyticsReport } from '../types';

// --- REALTIME BROADCAST SYSTEM ---
const BROADCAST_CHANNEL_NAME = 'wgk_realtime_db';
const broadcast = new BroadcastChannel(BROADCAST_CHANNEL_NAME);

type DBEvent = {
  table: string;
  event: 'INSERT' | 'UPDATE' | 'DELETE';
  new?: any;
  old?: any;
  timestamp: number;
};

const notifyChange = (table: string, event: 'INSERT' | 'UPDATE' | 'DELETE', newData?: any, oldData?: any) => {
  const payload: DBEvent = {
    table,
    event,
    new: newData,
    old: oldData,
    timestamp: Date.now()
  };
  
  // 1. Send to other tabs
  broadcast.postMessage(payload);
  
  // 2. Dispatch locally for current tab
  window.dispatchEvent(new CustomEvent('wgk:db:change', { detail: payload }));
};

// --- SEED DATA CONSTANTS ---

const MOCK_USERS: Profile[] = [
  {
    id: 'u_admin',
    username: 'admin_shp',
    full_name: 'Admin Principal',
    email: 'admin@sneakerhub.pro',
    role: 'super_admin',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=150&h=150',
    bio: 'Administrador del sistema.',
    verified: true,
    verification_level: 'id_verified',
    reputation_score: 100,
    collection_count: 50,
    follower_count: 1200,
    preferences: { shoe_size_us: '10', brands_followed: ['Jordan'], marketing_opt_in: true },
    points: 50000,
    tier: 'Patron',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'u_demo',
    username: 'sneaker_fan',
    full_name: 'Carlos Rivera',
    email: 'user@demo.com',
    role: 'verified_buyer',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=150&h=150',
    bio: 'Collecting since 2010.',
    verified: true,
    verification_level: 'id_verified',
    reputation_score: 80,
    collection_count: 25,
    follower_count: 300,
    preferences: { shoe_size_us: '10', brands_followed: ['Jordan', 'Nike'], marketing_opt_in: true },
    points: 12500,
    tier: 'Collector',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  // Generate 8 more users
  ...Array.from({ length: 8 }).map((_, i) => ({
    id: `u_${i+3}`,
    username: `user_${i+3}`,
    full_name: `Usuario Test ${i+3}`,
    email: `user${i+3}@example.com`,
    role: 'user' as const,
    avatar_url: `https://ui-avatars.com/api/?name=User+${i+3}&background=random`,
    verified: i % 3 === 0,
    verification_level: (i % 3 === 0 ? 'email' : 'none') as any,
    reputation_score: 10,
    collection_count: 0,
    follower_count: 0,
    preferences: { shoe_size_us: '9', brands_followed: [], marketing_opt_in: false },
    points: Math.floor(Math.random() * 5000),
    tier: 'Member' as const,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }))
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p_1',
    name: 'Air Jordan 1 Retro High OG "Dark Mocha"',
    description: 'El Air Jordan 1 Retro High OG "Dark Mocha" presenta una paleta distintiva que recuerda a la codiciada colaboración de Travis Scott.',
    brand: 'Jordan',
    category: 'High Top',
    base_price: 450,
    price: 450,
    is_featured: true,
    status: 'active',
    isHot: true,
    condition: 'New',
    color: 'Dark Mocha/Black',
    sku: '555088-105',
    slug: 'air-jordan-1-mocha',
    market_value: 500,
    price_history: [],
    authenticity_score: 100,
    trending_score: 100,
    tags: ['Jordan', 'Mocha'],
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1607522370275-f14bc3a5d288?auto=format&fit=crop&q=80&w=800'
    ],
    variants: [], // Populated below
    sizes: [], // Computed
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'p_2',
    name: 'Adidas Yeezy Boost 700 "Wave Runner"',
    description: 'Una silueta que definió una era. El Wave Runner combina estética dad-shoe con tecnología Boost de primera calidad.',
    brand: 'Yeezy',
    category: 'Lifestyle',
    base_price: 380,
    price: 380,
    is_featured: true,
    status: 'active',
    isNew: true,
    condition: 'New',
    color: 'Solid Grey',
    sku: 'B75571',
    slug: 'yeezy-700-wave-runner',
    market_value: 420,
    price_history: [],
    authenticity_score: 100,
    trending_score: 90,
    tags: ['Yeezy', 'Adidas'],
    images: [
      'https://images.unsplash.com/photo-1584735175315-9d58160926ad?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800'
    ],
    variants: [],
    sizes: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  // ... Add 18 more mock products generator if needed for full seed
  ...Array.from({ length: 18 }).map((_, i) => ({
    id: `p_${i+3}`,
    name: `Nike Dunk Low Retro #${i+1}`,
    description: 'Clásico diseño de baloncesto de los 80.',
    brand: i % 2 === 0 ? 'Nike' : 'New Balance',
    category: 'Low Top',
    base_price: 200 + (i * 20),
    price: 200 + (i * 20),
    is_featured: false,
    status: 'active' as const,
    condition: 'New' as const,
    color: i % 2 === 0 ? 'White/Black' : 'Grey/Navy',
    sku: `NK-DNK-${i+300}`,
    slug: `nike-dunk-low-${i+1}`,
    market_value: 200 + (i * 20) + 50,
    price_history: [],
    authenticity_score: 100,
    trending_score: 50,
    tags: ['Dunk', 'Retro'],
    images: [
        `https://images.unsplash.com/photo-${i % 2 === 0 ? '1637844528437-c60302a64c88' : '1627632858662-e6351cca27d6'}?auto=format&fit=crop&q=80&w=800`
    ],
    variants: [],
    sizes: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }))
];

// Helper to generate variants for products
MOCK_PRODUCTS.forEach(p => {
  const sizes = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'];
  p.variants = sizes.map(s => ({
    id: `v_${p.id}_${s.replace(' ', '')}`,
    product_id: p.id,
    size: s,
    stock_quantity: Math.floor(Math.random() * 10),
    reserved_quantity: 0,
    low_stock_threshold: 1,
    sku: `${p.sku}-${s.replace(' ', '')}`,
    price_adjustment: 0
  }));
  // Compute sizes for UI compatibility
  p.sizes = p.variants.map(v => ({ size: v.size, stock: v.stock_quantity }));
});

const MOCK_POSTS: CommunityPost[] = [
  {
    id: 'post_1',
    user_id: 'u_admin',
    content: '¡Bienvenidos a la nueva comunidad de WE GOT KICKS! 🚀 Aquí podrán compartir sus colecciones, discutir lanzamientos y conectar con otros entusiastas.',
    image_urls: ['https://images.unsplash.com/photo-1556906781-9a412961d289?auto=format&fit=crop&q=80&w=800'],
    hashtags: ['WGK', 'Community', 'Welcome'],
    like_count: 45,
    comment_count: 12,
    is_hidden: false,
    is_pinned: true,
    post_type: 'image',
    view_count: 1000,
    moderation_status: 'approved',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'post_2',
    user_id: 'u_demo',
    content: '¿Qué opinan de los próximos Travis Scott? ¿Cop or Drop? 🤔',
    image_urls: [],
    hashtags: ['TravisScott', 'Jordan1', 'Discussion'],
    like_count: 128,
    comment_count: 34,
    is_hidden: false,
    post_type: 'poll',
    view_count: 500,
    moderation_status: 'approved',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date().toISOString()
  },
  // Generate more posts
  ...Array.from({ length: 48 }).map((_, i) => ({
    id: `post_${i+3}`,
    user_id: MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)].id,
    content: `Just got these beauties! 🔥 #${i+1}`,
    image_urls: i % 3 === 0 ? ['https://images.unsplash.com/photo-1612731486859-963d76537d97?auto=format&fit=crop&q=80&w=800'] : [],
    hashtags: ['WDYWT', 'Sneakerhead'],
    like_count: Math.floor(Math.random() * 100),
    comment_count: Math.floor(Math.random() * 20),
    is_hidden: false,
    post_type: (i % 3 === 0 ? 'image' : 'text') as any,
    view_count: Math.floor(Math.random() * 500),
    moderation_status: 'approved' as const,
    created_at: new Date(Date.now() - (i * 86400000)).toISOString(),
    updated_at: new Date().toISOString()
  }))
];

const MOCK_TICKETS: SupportTicket[] = [
  {
    id: 't_1',
    ticket_number: 'TKT-2024-001',
    user_id: 'u_demo',
    user_name: 'Carlos Rivera',
    user_email: 'user@demo.com',
    subject: 'Problema con el envío de mi pedido',
    description: 'Mi pedido WGK-1023 no ha cambiado de estado en 3 días.',
    category: 'envios',
    priority: 'alta',
    status: 'en_progreso',
    assigned_to: 'u_admin',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 't_2',
    ticket_number: 'TKT-2024-002',
    user_id: 'u_demo',
    user_name: 'Carlos Rivera',
    user_email: 'user@demo.com',
    subject: 'Duda sobre autenticidad',
    description: '¿Incluyen certificado físico o solo digital?',
    category: 'productos',
    priority: 'media',
    status: 'abierto',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const MOCK_MESSAGES: TicketMessage[] = [
  {
    id: 'm_1',
    ticket_id: 't_1',
    sender_id: 'u_demo',
    sender_name: 'Carlos Rivera',
    is_agent: false,
    message: 'Hola, necesito ayuda con mi pedido.',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'm_2',
    ticket_id: 't_1',
    sender_id: 'u_admin',
    sender_name: 'Soporte SneakerHub',
    is_agent: true,
    message: 'Hola Carlos, estamos revisando con DHL. Te informo en breve.',
    created_at: new Date(Date.now() - 86400000 * 1.8).toISOString()
  }
];

const MOCK_ORDERS: Order[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `ord_${1000 + i}`,
  user_id: MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)].id,
  order_number: `WGK-${1000 + i}`,
  status: ['delivered', 'shipped', 'processing', 'pending', 'cancelled'][Math.floor(Math.random() * 5)] as OrderStatus,
  subtotal: 450,
  tax_amount: 0,
  shipping_amount: 15,
  discount_amount: 0,
  total: 465,
  currency: 'USD',
  payment_method: 'Credit Card',
  payment_status: 'paid',
  shipping_address: {
    firstName: 'Test',
    lastName: 'User',
    email: 'test@test.com',
    address: '123 Street',
    city: 'San Juan',
    country: 'PR',
    zip: '00901'
  },
  items: [
    { ...MOCK_PRODUCTS[0], selectedSize: 'US 9', quantity: 1 }
  ],
  created_at: new Date(Date.now() - (i * 86400000)).toISOString(),
  updated_at: new Date().toISOString(),
  customerName: 'Test User', // UI Helper
  customerEmail: 'test@test.com', // UI Helper
}));

// --- STORAGE SERVICE IMPLEMENTATION ---

const KEYS = {
  USERS: 'shp_users',
  PRODUCTS: 'shp_products',
  POSTS: 'shp_posts',
  ORDERS: 'shp_orders',
  TICKETS: 'shp_tickets',
  MESSAGES: 'shp_ticket_messages',
  COMMENTS: 'shp_comments',
  LIKES: 'shp_likes',
  CARTS: 'shp_carts'
};

const initialize = () => {
  if (!localStorage.getItem(KEYS.USERS)) localStorage.setItem(KEYS.USERS, JSON.stringify(MOCK_USERS));
  if (!localStorage.getItem(KEYS.PRODUCTS)) localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(MOCK_PRODUCTS));
  if (!localStorage.getItem(KEYS.POSTS)) localStorage.setItem(KEYS.POSTS, JSON.stringify(MOCK_POSTS));
  if (!localStorage.getItem(KEYS.ORDERS)) localStorage.setItem(KEYS.ORDERS, JSON.stringify(MOCK_ORDERS));
  if (!localStorage.getItem(KEYS.TICKETS)) localStorage.setItem(KEYS.TICKETS, JSON.stringify(MOCK_TICKETS));
  if (!localStorage.getItem(KEYS.MESSAGES)) localStorage.setItem(KEYS.MESSAGES, JSON.stringify(MOCK_MESSAGES));
};

initialize();

export const StorageService = {
  // --- USERS ---
  getUsers: (): Profile[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  
  getUser: (id: string): Profile | undefined => {
    return StorageService.getUsers().find(u => u.id === id);
  },

  updateUser: (id: string, data: Partial<Profile>) => {
    const users = StorageService.getUsers();
    const idx = users.findIndex(u => u.id === id);
    if (idx >= 0) {
      const oldUser = { ...users[idx] };
      users[idx] = { ...users[idx], ...data, updated_at: new Date().toISOString() };
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
      notifyChange('profiles', 'UPDATE', users[idx], oldUser);
    }
  },

  createUser: (profile: Profile) => {
    const users = StorageService.getUsers();
    users.push(profile);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    notifyChange('profiles', 'INSERT', profile);
  },

  // --- PRODUCTS ---
  getProducts: (): Product[] => JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]'),
  
  getProduct: (id: string): Product | undefined => {
    return StorageService.getProducts().find(p => p.id === id);
  },

  saveProduct: (product: Product) => {
    const products = StorageService.getProducts();
    const idx = products.findIndex(p => p.id === product.id);
    let event: 'INSERT' | 'UPDATE' = 'INSERT';
    let oldProduct = undefined;

    product.sizes = product.variants?.map(v => ({ size: v.size, stock: v.stock_quantity })) || [];
    
    if (idx >= 0) {
      event = 'UPDATE';
      oldProduct = { ...products[idx] };
      products[idx] = { ...product, updated_at: new Date().toISOString() };
    } else {
      products.unshift({ ...product, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    }
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
    notifyChange('products', event, product, oldProduct);
  },

  deleteProduct: (id: string) => {
    const products = StorageService.getProducts();
    const product = products.find(p => p.id === id);
    if (product) {
        const newProducts = products.filter(p => p.id !== id);
        localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(newProducts));
        notifyChange('products', 'DELETE', undefined, product);
    }
  },

  // --- COMMUNITY ---
  getCommunityPosts: (): CommunityPost[] => {
    const posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
    const users = StorageService.getUsers();
    // Join author data
    return posts.map((p: CommunityPost) => ({
      ...p,
      author: users.find(u => u.id === p.user_id)
    })).sort((a: CommunityPost, b: CommunityPost) => {
        if (a.is_pinned && !b.is_pinned) return -1;
        if (!a.is_pinned && b.is_pinned) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  },

  createPost: (post: Partial<CommunityPost>) => {
    const rawPosts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
    const newPost = {
      ...post,
      id: `post_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      like_count: 0,
      comment_count: 0,
      is_hidden: false,
      view_count: 0,
      moderation_status: 'pending'
    };
    rawPosts.unshift(newPost);
    localStorage.setItem(KEYS.POSTS, JSON.stringify(rawPosts));
    notifyChange('community_posts', 'INSERT', newPost);
  },

  toggleLikePost: (postId: string, userId: string) => {
    const posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
    const idx = posts.findIndex((p: CommunityPost) => p.id === postId);
    if (idx >= 0) {
      const oldPost = { ...posts[idx] };
      posts[idx].like_count += 1; 
      localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
      notifyChange('community_posts', 'UPDATE', posts[idx], oldPost);
      
      // Also notify likes table
      const newLike = { id: `l_${Date.now()}`, post_id: postId, user_id: userId, created_at: new Date().toISOString() };
      notifyChange('post_likes', 'INSERT', newLike);
    }
  },

  addCommentToPost: (postId: string, comment: Partial<PostComment>) => {
    const posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
    const idx = posts.findIndex((p: CommunityPost) => p.id === postId);
    
    // Save comment to comments table (mock)
    const comments = JSON.parse(localStorage.getItem(KEYS.COMMENTS) || '[]');
    const newComment = {
        ...comment,
        id: `c_${Date.now()}`,
        post_id: postId,
        created_at: new Date().toISOString()
    };
    comments.push(newComment);
    localStorage.setItem(KEYS.COMMENTS, JSON.stringify(comments));
    notifyChange('post_comments', 'INSERT', newComment);

    if (idx >= 0) {
      const oldPost = { ...posts[idx] };
      posts[idx].comment_count += 1;
      localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
      notifyChange('community_posts', 'UPDATE', posts[idx], oldPost);
    }
  },

  getPostComments: (postId: string): PostComment[] => {
      const comments = JSON.parse(localStorage.getItem(KEYS.COMMENTS) || '[]');
      const users = StorageService.getUsers();
      return comments
        .filter((c: PostComment) => c.post_id === postId)
        .map((c: PostComment) => ({
            ...c,
            author: users.find(u => u.id === c.user_id)
        }));
  },

  togglePostVisibility: (postId: string) => {
      const posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
      const idx = posts.findIndex((p: CommunityPost) => p.id === postId);
      if (idx >= 0) {
          const oldPost = { ...posts[idx] };
          posts[idx].is_hidden = !posts[idx].is_hidden;
          localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
          notifyChange('community_posts', 'UPDATE', posts[idx], oldPost);
      }
  },

  togglePostPin: (postId: string) => {
    const posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
    const idx = posts.findIndex((p: CommunityPost) => p.id === postId);
    if (idx >= 0) {
        const oldPost = { ...posts[idx] };
        posts[idx].is_pinned = !posts[idx].is_pinned;
        localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
        notifyChange('community_posts', 'UPDATE', posts[idx], oldPost);
    }
  },

  deletePost: (postId: string) => {
      let posts = JSON.parse(localStorage.getItem(KEYS.POSTS) || '[]');
      const post = posts.find((p: CommunityPost) => p.id === postId);
      if (post) {
        posts = posts.filter((p: CommunityPost) => p.id !== postId);
        localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
        notifyChange('community_posts', 'DELETE', undefined, post);
      }
  },

  // --- ORDERS ---
  getOrders: (): Order[] => {
      const stored = localStorage.getItem(KEYS.ORDERS);
      return stored ? JSON.parse(stored) : [];
  },

  saveOrder: (order: Order) => {
    const orders = StorageService.getOrders();
    orders.unshift(order);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
    notifyChange('orders', 'INSERT', order);
    
    // Update inventory stock
    const products = StorageService.getProducts();
    order.items.forEach(item => {
        const prodIdx = products.findIndex(p => p.id === item.id);
        if (prodIdx >= 0) {
            const oldProduct = { ...products[prodIdx] };
            const variantIdx = products[prodIdx].variants.findIndex(v => v.size === item.selectedSize);
            if (variantIdx >= 0) {
                products[prodIdx].variants[variantIdx].stock_quantity = Math.max(0, products[prodIdx].variants[variantIdx].stock_quantity - item.quantity);
                products[prodIdx].sizes = products[prodIdx].variants.map(v => ({ size: v.size, stock: v.stock_quantity }));
            }
            notifyChange('products', 'UPDATE', products[prodIdx], oldProduct);
        }
    });
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  updateOrderStatus: (orderId: string, status: OrderStatus) => {
    const orders = StorageService.getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx >= 0) {
      const oldOrder = { ...orders[idx] };
      orders[idx].status = status;
      orders[idx].updated_at = new Date().toISOString();
      localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
      notifyChange('orders', 'UPDATE', orders[idx], oldOrder);
    }
  },

  // --- SUPPORT TICKETS (NEW) ---
  getTickets: (): SupportTicket[] => JSON.parse(localStorage.getItem(KEYS.TICKETS) || '[]'),

  getTicketMessages: (ticketId: string): TicketMessage[] => {
      const messages = JSON.parse(localStorage.getItem(KEYS.MESSAGES) || '[]');
      return messages.filter((m: TicketMessage) => m.ticket_id === ticketId).sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  },

  createTicket: (ticket: SupportTicket) => {
      const tickets = StorageService.getTickets();
      tickets.unshift(ticket);
      localStorage.setItem(KEYS.TICKETS, JSON.stringify(tickets));
      notifyChange('tickets', 'INSERT', ticket);
  },

  updateTicketStatus: (id: string, status: any) => {
      const tickets = StorageService.getTickets();
      const idx = tickets.findIndex(t => t.id === id);
      if (idx >= 0) {
          const old = {...tickets[idx]};
          tickets[idx].status = status;
          tickets[idx].updated_at = new Date().toISOString();
          localStorage.setItem(KEYS.TICKETS, JSON.stringify(tickets));
          notifyChange('tickets', 'UPDATE', tickets[idx], old);
      }
  },

  addTicketMessage: (message: TicketMessage) => {
      const messages = JSON.parse(localStorage.getItem(KEYS.MESSAGES) || '[]');
      messages.push(message);
      localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
      
      // Update ticket updated_at
      const tickets = StorageService.getTickets();
      const idx = tickets.findIndex(t => t.id === message.ticket_id);
      if(idx >= 0) {
          tickets[idx].updated_at = message.created_at;
          tickets[idx].last_message_at = message.created_at;
          localStorage.setItem(KEYS.TICKETS, JSON.stringify(tickets));
      }
      
      notifyChange('ticket_messages', 'INSERT', message);
  },

  // --- ANALYTICS (NEW) ---
  getAnalyticsData: () => {
      const orders = StorageService.getOrders();
      const products = StorageService.getProducts();
      
      // Mock aggregations
      const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
      const totalOrders = orders.length;
      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
      
      return {
          revenue: totalRevenue,
          orders: totalOrders,
          aov: averageOrderValue,
          inventoryValue: products.reduce((sum, p) => sum + (p.cost_price || 0) * (p.sizes.reduce((s, si) => s + si.stock, 0)), 0),
          conversionRate: 2.4 // Mock static
      };
  },

  // --- CARTS (Realtime Support) ---
  getUserCart: (userId: string) => {
      const carts = JSON.parse(localStorage.getItem(KEYS.CARTS) || '{}');
      return carts[userId] || [];
  },

  saveUserCart: (userId: string, cartItems: CartItem[]) => {
      const carts = JSON.parse(localStorage.getItem(KEYS.CARTS) || '{}');
      carts[userId] = cartItems;
      localStorage.setItem(KEYS.CARTS, JSON.stringify(carts));
      // Notify cart items table update simulation
      notifyChange('cart_items', 'UPDATE', { userId, items: cartItems });
  },

  reset: () => {
    localStorage.clear();
    initialize();
    window.location.reload();
  }
};

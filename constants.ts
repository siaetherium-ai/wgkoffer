


import { Product, Testimonial, Review, CommunityPost, WGKUser, PortfolioItem } from './types';

export const BRANDS = ['Nike', 'Jordan', 'Adidas', 'Yeezy', 'New Balance', 'Asics', 'Crocs', 'Louis Vuitton', 'Off-White', 'Rick Owens', 'Balenciaga'];
export const SIZES = ['US 4', 'US 4.5', 'US 5', 'US 5.5', 'US 6', 'US 6.5', 'US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 11.5', 'US 12', 'US 13', 'US 14'];
export const CONDITIONS = ['New', 'Pre-owned', 'Like New'];

// Helper to generate price history
const generatePriceHistory = (basePrice: number) => {
  const history = [];
  let currentPrice = basePrice * 0.8;
  for (let i = 12; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const volatility = (Math.random() - 0.4) * 50; // Random fluctuation
    currentPrice += volatility;
    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(currentPrice),
      source: 'wgk_avg' as const
    });
  }
  return history;
};

export const PRODUCTS: Product[] = [
  {
    id: 'aj1-mocha',
    name: 'Air Jordan 1 Retro High OG "Dark Mocha"',
    brand: 'Jordan',
    category: 'High Top',
    base_price: 3008.00,
    price: 3008.00,
    cost_price: 2200.00,
    market_value: 3150,
    authenticity_score: 100,
    trending_score: 95,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1607522370275-f14bc3a5d288?auto=format&fit=crop&q=80&w=800',
    ],
    variants: [],
    sizes: [
      { size: 'US 8', stock: 5 },
      { size: 'US 9', stock: 2 },
      { size: 'US 10', stock: 1 },
      { size: 'US 11', stock: 0 },
    ],
    condition: 'New',
    isHot: true,
    is_featured: true,
    color: 'Brown',
    sku: '555088-105',
    slug: 'air-jordan-1-mocha',
    release_date: '2020-10-31',
    description: 'El Air Jordan 1 Retro High OG "Dark Mocha" presenta una paleta distintiva que recuerda a la codiciada colaboración de Travis Scott.',
    status: 'active',
    price_history: generatePriceHistory(3008),
    tags: ['Jordan', 'High Top', 'Mocha'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'yeezy-waverunner',
    name: 'Adidas Yeezy Boost 700 "Wave Runner"',
    brand: 'Yeezy',
    category: 'Lifestyle',
    base_price: 485.00,
    price: 485.00,
    originalPrice: 550.00,
    cost_price: 300.00,
    market_value: 510,
    authenticity_score: 100,
    trending_score: 88,
    images: [
      'https://images.unsplash.com/photo-1584735175315-9d58160926ad?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    ],
    variants: [],
    sizes: [
      { size: 'US 9', stock: 10 },
      { size: 'US 10', stock: 4 },
    ],
    condition: 'New',
    isNew: true,
    is_featured: true,
    color: 'Multi',
    sku: 'B75571',
    slug: 'yeezy-boost-700-wave-runner',
    release_date: '2017-11-01',
    description: 'Una silueta que definió una era. El Wave Runner combina estética dad-shoe con tecnología Boost de primera calidad.',
    status: 'active',
    price_history: generatePriceHistory(485),
    tags: ['Yeezy', 'Adidas', 'Boost'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'offwhite-dunk',
    name: 'Nike Dunk Low x Off-White "Lot 1"',
    brand: 'Nike',
    category: 'Low Top',
    base_price: 1250.00,
    price: 1250.00,
    cost_price: 800.00,
    market_value: 1400,
    authenticity_score: 100,
    trending_score: 92,
    images: [
      'https://images.unsplash.com/photo-1637844528437-c60302a64c88?auto=format&fit=crop&q=80&w=800',
    ],
    variants: [],
    sizes: [
      { size: 'US 8', stock: 1 },
      { size: 'US 12', stock: 1 },
    ],
    condition: 'New',
    isHot: true,
    is_featured: true,
    color: 'White',
    sku: 'DM1602-127',
    slug: 'nike-dunk-low-off-white-lot-1',
    release_date: '2021-08-09',
    description: 'Parte de la colección "The 50" de Virgil Abloh. El Lote 1 es el más exclusivo.',
    status: 'active',
    price_history: generatePriceHistory(1250),
    tags: ['Nike', 'Off-White', 'Dunk'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'nb-550',
    name: 'New Balance 550 "Aimé Leon Dore Green"',
    brand: 'New Balance',
    category: 'Lifestyle',
    base_price: 350.00,
    price: 350.00,
    cost_price: 180.00,
    market_value: 380,
    authenticity_score: 100,
    trending_score: 85,
    images: [
      'https://images.unsplash.com/photo-1627632858662-e6351cca27d6?auto=format&fit=crop&q=80&w=800',
    ],
    variants: [],
    sizes: [
      { size: 'US 7', stock: 8 },
      { size: 'US 8', stock: 5 },
      { size: 'US 9', stock: 0 },
    ],
    condition: 'New',
    is_featured: false,
    color: 'White',
    sku: 'BB550ALD',
    slug: 'new-balance-550-ald-green',
    release_date: '2020-10-09',
    description: 'El regreso de una leyenda del baloncesto de los 80, reimaginado por Teddy Santis.',
    status: 'active',
    price_history: generatePriceHistory(350),
    tags: ['New Balance', 'ALD', '550'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'travis-phantom',
    name: 'Air Jordan 1 Low OG x Travis Scott "Black Phantom"',
    brand: 'Jordan',
    category: 'Low Top',
    base_price: 950.00,
    price: 950.00,
    cost_price: 650.00,
    market_value: 1050,
    authenticity_score: 100,
    trending_score: 98,
    images: [
      'https://images.unsplash.com/photo-1669238688402-23f27718224c?auto=format&fit=crop&q=80&w=800',
    ],
    variants: [],
    sizes: [
      { size: 'US 10', stock: 3 },
      { size: 'US 11', stock: 2 },
    ],
    condition: 'New',
    isHot: true,
    is_featured: true,
    color: 'Black',
    sku: 'DM7866-001',
    slug: 'air-jordan-1-low-travis-scott-black-phantom',
    release_date: '2022-12-15',
    description: 'El "Black Phantom" se aleja de los tonos tierra habituales de Travis para ofrecer una estética elegante y oscura.',
    status: 'active',
    price_history: generatePriceHistory(950),
    tags: ['Jordan', 'Travis Scott', 'Low'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    userId: 'u1',
    userName: 'Carlos Méndez',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&h=100',
    productId: 'aj1-mocha',
    productName: 'Air Jordan 1 Mocha',
    productImage: PRODUCTS[0].images[0],
    rating: 5,
    fitRating: 3,
    title: 'Autenticidad Garantizada',
    content: 'Había escuchado de WGK por amigos. El proceso de envío fue súper rápido a Carolina. El empaque es de otro nivel.',
    date: 'Hace 2 días',
    verifiedPurchase: true,
    likes: 12
  },
  {
    id: '2',
    userId: 'u2',
    userName: 'Valeria S.',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=100&h=100',
    productId: 'yeezy-waverunner',
    productName: 'Yeezy Boost 700',
    productImage: PRODUCTS[1].images[0],
    rating: 5,
    fitRating: 4,
    title: 'Comodidad Absoluta',
    content: 'Los Wave Runners son un clásico. Gracias a Jorge por la ayuda con la talla, corren un poco pequeños así que subí media talla.',
    date: 'Hace 1 semana',
    verifiedPurchase: true,
    likes: 45
  }
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'p1',
    user_id: 'u3',
    post_type: 'discussion',
    content: 'Los rumores dicen que será exclusivo para tiendas tier 0. ¿Creen que lleguen pares a la isla?',
    created_at: new Date(Date.now() - 3600000 * 3).toISOString(), // 3 hours ago
    updated_at: new Date().toISOString(),
    like_count: 234,
    comment_count: 0,
    hashtags: ['Rumor', 'Travis Scott'],
    image_urls: [],
    is_hidden: false,
    is_pinned: true,
    view_count: 1200,
    moderation_status: 'approved'
  },
  {
    id: 'p2',
    user_id: 'u1',
    post_type: 'image',
    content: 'Directo al pie. La calidad del cuero es impresionante.',
    image_urls: ['https://images.unsplash.com/photo-1612731486859-963d76537d97?auto=format&fit=crop&q=80&w=800'],
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    updated_at: new Date().toISOString(),
    like_count: 89,
    comment_count: 1,
    hashtags: ['WDYWT', 'Jordan 1'],
    is_hidden: false,
    view_count: 850,
    moderation_status: 'approved'
  }
];

const MOCK_PORTFOLIO: PortfolioItem[] = [
    {
        productId: 'aj1-mocha',
        productName: 'Air Jordan 1 Retro High OG "Dark Mocha"',
        image: PRODUCTS[0].images[0],
        purchasePrice: 450,
        currentValue: 680,
        purchaseDate: '2023-01-15',
        condition: 'New',
        size: 'US 10'
    },
    {
        productId: 'yeezy-waverunner',
        productName: 'Adidas Yeezy Boost 700 "Wave Runner"',
        image: PRODUCTS[1].images[0],
        purchasePrice: 300,
        currentValue: 485,
        purchaseDate: '2023-03-22',
        condition: 'Pre-owned',
        size: 'US 9.5'
    },
    {
        productId: 'nb-550',
        productName: 'New Balance 550 ALD Green',
        image: PRODUCTS[3].images[0],
        purchasePrice: 550,
        currentValue: 350,
        purchaseDate: '2023-06-10',
        condition: 'New',
        size: 'US 10'
    }
];

export const MOCK_USER_PROFILE: WGKUser = {
  id: 'u_demo',
  email: 'jorge@wgk.com',
  full_name: 'Jorge Andres',
  role: 'verified_buyer',
  username: 'jorge_kicks',
  avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=150&h=150',
  bio: 'Curador de sneakers y fundador. Amante de las Jordan 1 y la cultura urbana de PR.',
  tier: 'Patron',
  points: 12500,
  verified: true,
  verification_level: 'id_verified',
  reputation_score: 98,
  collection_count: 145,
  follower_count: 3400,
  preferences: {
    shoe_size_us: '10.5',
    brands_followed: ['Jordan', 'Nike'],
    marketing_opt_in: true
  },
  created_at: '2023-10-01',
  updated_at: new Date().toISOString()
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos M.',
    location: 'Miami, FL',
    role: 'Coleccionista',
    image: 'https://picsum.photos/seed/user1/100/100',
    text: "Increíble servicio. Llegaron a Miami en 2 días y el empaque era blindado. Definitivamente auténticos.",
    productImage: PRODUCTS[0].images[0]
  },
  {
    id: '2',
    name: 'Sofía R.',
    location: 'San Juan, PR',
    role: 'Fashion Blogger',
    image: 'https://picsum.photos/seed/user2/100/100',
    text: "WE GOT KICKS es el único lugar en PR donde confío para mis exclusivos. La atención al detalle es otro nivel.",
    productImage: PRODUCTS[1].images[0]
  },
  {
    id: '3',
    name: 'Jorge D.',
    location: 'Madrid, ES',
    role: 'Sneakerhead',
    image: 'https://picsum.photos/seed/user3/100/100',
    text: "Tenía dudas por el envío internacional, pero llegó perfecto a España. Las Jordan 1 están impecables.",
    productImage: PRODUCTS[2].images[0]
  }
];

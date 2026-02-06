
// --- Database Schema Types (Mirrors PostgreSQL Schema) ---

export type UserRole = 'user' | 'verified_buyer' | 'moderator' | 'admin' | 'super_admin';
export type VerificationLevel = 'none' | 'email' | 'id_verified' | 'vip_collector';

export interface Profile {
  id: string; // UUID
  username: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  bio?: string;
  role: UserRole;
  verification_level: VerificationLevel;
  reputation_score: number; // For community trust
  points: number;
  tier: 'Member' | 'Collector' | 'Connoisseur' | 'Investor' | 'Patron';
  preferences: {
    shoe_size_us: string;
    brands_followed: string[];
    marketing_opt_in: boolean;
  };
  collection_count: number;
  follower_count: number;
  created_at: string;
  updated_at: string;
  // Compatibility fields
  phone?: string;
  birth_date?: string;
  verified?: boolean; 
}

// Alias for backward compatibility
export type User = Profile; 
export type WGKUser = Profile;

export interface ProductVariant {
  id: string; // UUID
  product_id: string;
  size: string;
  color?: string; // e.g., "University Blue"
  sku: string;
  stock_quantity: number;
  reserved_quantity: number; // Items in carts but not paid
  low_stock_threshold: number;
  price_adjustment: number; // + or - from base price
  weight_kg?: number;
}

export interface PriceHistoryItem {
  date: string;
  price: number;
  source: 'retail' | 'resell' | 'wgk_avg';
}

export interface ProductImage {
  id: string;
  url: string;
  alt_text: string;
  is_primary: boolean;
  image_type: 'studio' | 'lifestyle' | '360' | 'detail';
  sort_order: number;
}

export interface Product {
  id: string; // UUID
  name: string;
  slug: string; // SEO friendly URL
  brand: string;
  category: string; // 'High Top', 'Low Top', etc.
  
  // Pricing
  base_price: number;
  price: number; // Display/Effective Price
  originalPrice?: number; // For UI strike-through
  sale_price?: number;
  cost_price?: number; // Internal Use
  market_value: number; // Estimated resale value
  price_history: PriceHistoryItem[];

  // Inventory & Status
  status: 'draft' | 'active' | 'archived';
  is_featured: boolean;
  trending_score: number; // Calculated via algorithm
  
  // Rich Content
  description: string; // HTML/Markdown
  story?: string; // The history behind the shoe
  materials?: string; // "Premium leather, suede..."
  authenticity_details?: string; // Specific checks for this model
  authenticity_score: number; // 0-100
  
  // Media & Metadata
  images: string[]; // Legacy array for compatibility
  product_images?: ProductImage[]; // New robust relation
  variants: ProductVariant[];
  sizes: { size: string; stock: number }[]; // Computed UI helper
  
  // Meta
  sku: string; // Master SKU
  color: string;
  release_date?: string;
  condition: 'New' | 'Pre-owned' | 'Like New';
  tags: string[];
  
  // UI Helpers
  isHot?: boolean;
  isNew?: boolean;
  
  created_at: string;
  updated_at: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  author?: Profile;
  post_type: 'text' | 'image' | 'poll' | 'discussion' | 'question' | 'showcase';
  content: string;
  image_urls: string[];
  tagged_products?: string[]; // IDs of products in the photo
  hashtags: string[];
  
  // Metrics
  like_count: number;
  comment_count: number;
  view_count: number;
  
  // Moderation
  is_hidden: boolean;
  is_pinned?: boolean;
  moderation_status: 'pending' | 'approved' | 'rejected';
  
  created_at: string;
  updated_at: string;
}

export interface PostLike {
  id: string;
  post_id: string;
  user_id: string;
  created_at: string;
}

export interface PostComment {
  id: string;
  post_id: string;
  user_id: string;
  author?: Profile;
  content: string;
  likes: number;
  created_at: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
  variantId?: string;
}

export type OrderStatus = 'pending' | 'payment_verified' | 'processing' | 'quality_check' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  zip: string;
  phone?: string;
}

export interface Order {
  id: string;
  user_id?: string;
  order_number: string; // Human readable WGK-2024-001
  status: OrderStatus;
  
  // Financials
  subtotal: number;
  tax_amount: number;
  shipping_amount: number;
  discount_amount: number;
  total: number;
  currency: string;
  payment_method: string;
  payment_status: 'unpaid' | 'paid' | 'failed' | 'refunded';
  stripe_payment_intent_id?: string;

  // Logistics
  shipping_address: ShippingAddress;
  billing_address?: ShippingAddress;
  tracking_number?: string;
  carrier?: string;
  estimated_delivery?: string;

  // Relations
  items: CartItem[]; // Simplified for UI, typically would be OrderItem[]
  
  // UI Helpers
  customerName?: string;
  customerEmail?: string;
  
  created_at: string;
  updated_at: string;
}

export interface DashboardMetric {
  label: string;
  value: string | number;
  change: number; // Percentage change
  trend: 'up' | 'down' | 'neutral';
  period: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  target: string;
  user: string;
  timestamp: string;
  type: 'order' | 'product' | 'system' | 'customer' | 'community' | 'ticket';
}

export interface SalesDataPoint {
  date: string;
  value: number;
}

export interface PortfolioItem {
  productId: string;
  productName: string;
  image: string;
  purchasePrice: number;
  currentValue: number;
  purchaseDate: string;
  condition: string;
  size: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  image: string;
  text: string;
  productImage: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  productId: string;
  productName: string;
  productImage: string;
  rating: number;
  fitRating?: number;
  title: string;
  content: string;
  date: string;
  verifiedPurchase: boolean;
  likes: number;
}

// --- NEW TYPES FOR SNEAKERHUB PRO ---

export type TicketStatus = 'abierto' | 'en_progreso' | 'resuelto' | 'cerrado';
export type TicketPriority = 'baja' | 'media' | 'alta' | 'critica';
export type TicketCategory = 'ventas' | 'envios' | 'productos' | 'tecnico' | 'devoluciones';

export interface TicketMessage {
  id: string;
  ticket_id: string;
  sender_id: string; // User ID or Admin ID
  sender_name: string;
  is_agent: boolean;
  message: string;
  attachments?: string[];
  created_at: string;
}

export interface SupportTicket {
  id: string;
  ticket_number: string;
  user_id: string;
  user_name: string;
  user_email: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  assigned_to?: string; // Admin ID
  created_at: string;
  updated_at: string;
  last_message_at?: string;
}

export interface AnalyticsReport {
  id: string;
  type: 'sales' | 'inventory' | 'customers' | 'marketing';
  generated_at: string;
  period_start: string;
  period_end: string;
  data: any; // Flexible JSON payload
}

export type UserRole = 'admin' | 'affiliate';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  username: string;
  role: UserRole;
  avatar_url?: string;
  whatsapp?: string;
  bio?: string;
  bank_name?: string;
  bank_account_number?: string;
  bank_account_name?: string;
  status: 'active' | 'suspended';
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  image_url?: string;
  created_at: string;
}

export type MarketplacePlatform = 'TikTok Shop' | 'Shopee' | 'Tokopedia' | 'Lazada';

export interface Product {
  id: string;
  category_id: string;
  category?: Category;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price?: number;
  commission_rate: number; // percentage, e.g., 12.5%
  images: string[];
  sizes: string[];
  colors: string[];
  marketplace_url: string;
  marketplace_platform: MarketplacePlatform;
  rating: number;
  reviews_count: number;
  is_featured: boolean;
  is_trending: boolean;
  is_new_arrival: boolean;
  status: 'active' | 'draft' | 'archived';
  stock: number;
  created_at: string;
  updated_at: string;
}

export type AffiliateTier = 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
export type AffiliateStatus = 'pending' | 'approved' | 'rejected' | 'inactive';

export interface Affiliate {
  id: string;
  user_id: string;
  profile?: Profile;
  referral_code: string;
  tier: AffiliateTier;
  status: AffiliateStatus;
  total_clicks: number;
  total_orders: number;
  total_commission: number;
  pending_commission: number;
  approved_commission: number;
  available_balance: number;
  created_at: string;
  updated_at: string;
}

export interface AffiliateLink {
  id: string;
  affiliate_id: string;
  product_id: string;
  product?: Product;
  unique_code: string;
  short_url: string;
  clicks_count: number;
  orders_count: number;
  created_at: string;
}

export interface AffiliateClick {
  id: string;
  affiliate_id: string;
  link_id: string;
  product_id?: string;
  visitor_ip?: string;
  user_agent?: string;
  referer?: string;
  source_channel: 'Instagram' | 'Shopee Live' | 'TikTok Live' | 'Facebook' | 'Direct';
  created_at: string;
}

export type OrderStatus = 'pending' | 'verified' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  order_number: string;
  affiliate_id?: string;
  affiliate?: Affiliate;
  product_id: string;
  product?: Product;
  customer_name: string;
  amount: number;
  status: OrderStatus;
  marketplace: string;
  verification_note?: string;
  created_at: string;
  updated_at: string;
}

export type CommissionStatus = 'pending' | 'approved' | 'paid' | 'rejected';

export interface Commission {
  id: string;
  affiliate_id: string;
  order_id: string;
  product_id: string;
  product?: Product;
  amount: number;
  rate: number;
  status: CommissionStatus;
  created_at: string;
  updated_at: string;
}

export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

export interface Withdrawal {
  id: string;
  affiliate_id: string;
  affiliate?: Affiliate;
  amount: number;
  bank_name: string;
  bank_account_number: string;
  bank_account_name: string;
  status: WithdrawalStatus;
  proof_image_url?: string;
  admin_note?: string;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'order' | 'commission' | 'withdrawal' | 'affiliate_status' | 'system';
  is_read: boolean;
  link?: string;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  user_avatar?: string;
  rating: number;
  comment: string;
  created_at: string;
}

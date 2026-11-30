import { Affiliate, Category, Order, Product, Profile, Review, Withdrawal, Notification } from "@/types/database";

export const initialCategories: Category[] = [
  {
    id: "cat-1",
    name: "Atasan",
    slug: "atasan",
    icon: "Shirt",
    description: "Koleksi blouse feminin, crop top elegan, dan knitwear premium",
    image_url: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-2",
    name: "Celana",
    slug: "celana",
    icon: "Columns",
    description: "Wide leg pants, trousers minimalis, dan linen pants anggun",
    image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-3",
    name: "Rok",
    slug: "rok",
    icon: "Sparkles",
    description: "Pleated maxi skirt, satin bias cut, dan a-line skirt menawan",
    image_url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-4",
    name: "Dress",
    slug: "dress",
    icon: "Heart",
    description: "Gaun pesta elegan, floral wrap dress, dan minimalist midi dress",
    image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-5",
    name: "Hijab",
    slug: "hijab",
    icon: "Crown",
    description: "Pashmina silk shimmer, pashmina airflow, dan voal paris ultra lembut",
    image_url: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-6",
    name: "Tas",
    slug: "tas",
    icon: "ShoppingBag",
    description: "Classic quilted shoulder bag, tote bag kulit, dan micro bag chic",
    image_url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-7",
    name: "Sepatu",
    slug: "sepatu",
    icon: "Footprints",
    description: "Kitten heels, strappy sandals, mule shoes, dan platform loafers",
    image_url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
  {
    id: "cat-8",
    name: "Aksesoris",
    slug: "aksesoris",
    icon: "Gem",
    description: "Kalung mutiara air tawar, satin hair scrunchie, dan vintage belt",
    image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80",
    created_at: new Date().toISOString(),
  },
];

export const initialProducts: Product[] = [];

export const initialProfiles: Profile[] = [];

export const initialAffiliates: Affiliate[] = [];

export const initialOrders: Order[] = [];

export const initialWithdrawals: Withdrawal[] = [];

export const initialReviews: Review[] = [];

export const initialNotifications: Notification[] = [];

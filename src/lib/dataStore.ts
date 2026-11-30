import { 
  Affiliate, 
  AffiliateClick, 
  AffiliateLink, 
  Category, 
  Commission, 
  Notification, 
  Order, 
  Product, 
  Profile, 
  Review, 
  Withdrawal 
} from "@/types/database";
import { 
  initialAffiliates, 
  initialCategories, 
  initialNotifications, 
  initialOrders, 
  initialProducts, 
  initialProfiles, 
  initialReviews, 
  initialWithdrawals 
} from "@/data/mockData";
import { supabase, isSupabaseConfigured } from "./supabaseClient";

const STORAGE_KEYS = {
  PRODUCTS: "ootdgrils_products",
  CATEGORIES: "ootdgrils_categories",
  AFFILIATES: "ootdgrils_affiliates",
  PROFILES: "ootdgrils_profiles",
  ORDERS: "ootdgrils_orders",
  COMMISSIONS: "ootdgrils_commissions",
  WITHDRAWALS: "ootdgrils_withdrawals",
  CLICKS: "ootdgrils_clicks",
  NOTIFICATIONS: "ootdgrils_notifications",
  REVIEWS: "ootdgrils_reviews",
  AFFILIATE_LINKS: "ootdgrils_affiliate_links",
};

function getLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Local storage save error", e);
  }
}

// ==========================================
// PRODUCTS SERVICE
// ==========================================
export async function fetchProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase products fetch failed, using local store", e);
    }
  }
  return getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('slug', slug)
        .maybeSingle();
      if (!error && data) return data;
    } catch (e) {
      console.warn("Supabase product by slug failed", e);
    }
  }
  const products = await fetchProducts();
  return products.find(p => p.slug === slug) || null;
}

export async function saveProduct(product: Partial<Product>): Promise<Product> {
  let saved: Product;
  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);

  if (product.id) {
    saved = { ...products.find(p => p.id === product.id)!, ...product, updated_at: new Date().toISOString() };
  } else {
    saved = {
      ...product,
      id: `prod-${Date.now()}`,
      slug: (product.name || `product-${Date.now()}`).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: 5.0,
      reviews_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Product;
  }

  // Update local storage
  const updatedList = product.id 
    ? products.map(p => p.id === product.id ? saved : p) 
    : [saved, ...products];
  setLocal(STORAGE_KEYS.PRODUCTS, updatedList);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('products').upsert(saved).select().single();
      if (!error && data) return data;
    } catch (e) {
      console.warn("Failed to sync product to Supabase", e);
    }
  }

  return saved;
}

export async function removeProduct(id: string): Promise<boolean> {
  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  const filtered = products.filter(p => p.id !== id);
  setLocal(STORAGE_KEYS.PRODUCTS, filtered);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('products').delete().eq('id', id);
    } catch (e) {
      console.warn("Failed to delete product from Supabase", e);
    }
  }
  return true;
}

// ==========================================
// CATEGORIES SERVICE
// ==========================================
export async function fetchCategories(): Promise<Category[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('categories').select('*').order('name');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase categories fetch failed", e);
    }
  }
  return getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
}

// ==========================================
// AFFILIATES SERVICE
// ==========================================
export async function fetchAffiliates(): Promise<Affiliate[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('affiliates')
        .select('*, profile:profiles(*)')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase fetchAffiliates failed", e);
    }
  }

  const profiles = getLocal<Profile[]>(STORAGE_KEYS.PROFILES, initialProfiles);
  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  
  return affiliates.map(aff => ({
    ...aff,
    profile: profiles.find(p => p.id === aff.user_id)
  }));
}

export async function fetchAffiliateByUserId(userId: string): Promise<Affiliate | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('affiliates')
        .select('*, profile:profiles(*)')
        .eq('user_id', userId)
        .maybeSingle();
      if (!error && data) return data;
    } catch (e) {
      console.warn("Supabase fetchAffiliateByUserId failed", e);
    }
  }

  const affiliates = await fetchAffiliates();
  return affiliates.find(a => a.user_id === userId) || null;
}

export async function updateAffiliateStatus(affiliateId: string, status: 'approved' | 'rejected' | 'inactive'): Promise<Affiliate> {
  const affiliates = await fetchAffiliates();
  const updated = affiliates.map(a => a.id === affiliateId ? { ...a, status, updated_at: new Date().toISOString() } : a);
  setLocal(STORAGE_KEYS.AFFILIATES, updated);

  const target = updated.find(a => a.id === affiliateId)!;

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('affiliates')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', affiliateId);
    } catch (e) {
      console.warn("Supabase updateAffiliateStatus failed", e);
    }
  }

  // Add notification for the affiliate user
  if (target?.user_id) {
    await addNotification({
      user_id: target.user_id,
      title: status === 'approved' ? "Akun Affiliate Disetujui! 🎉" : "Status Akun Diperbarui",
      message: status === 'approved' 
        ? "Selamat! Akun affiliate kamu telah disetujui admin. Kamu sekarang bisa mulai membuat link promosi."
        : `Status keanggotaan affiliate kamu saat ini: ${status}.`,
      type: "affiliate_status",
      is_read: false,
      link: "/dashboard/affiliate"
    });
  }

  return target;
}

// ==========================================
// CLICKS & TRACKING SERVICE
// ==========================================
export async function recordAffiliateClick(params: {
  affiliateCode: string;
  productId?: string;
  sourceChannel?: 'Instagram' | 'Shopee Live' | 'TikTok Live' | 'Facebook' | 'Direct';
}): Promise<void> {
  const affiliates = await fetchAffiliates();
  const aff = affiliates.find(a => a.referral_code === params.affiliateCode);
  if (!aff) return;

  const clicks = getLocal<AffiliateClick[]>(STORAGE_KEYS.CLICKS, []);
  const newClick: AffiliateClick = {
    id: `clk-${Date.now()}`,
    affiliate_id: aff.id,
    link_id: `lnk-${params.productId || 'store'}`,
    product_id: params.productId,
    visitor_ip: '127.0.0.1',
    user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    referer: typeof document !== 'undefined' ? document.referrer : '',
    source_channel: params.sourceChannel || 'Direct',
    created_at: new Date().toISOString(),
  };

  clicks.push(newClick);
  setLocal(STORAGE_KEYS.CLICKS, clicks);

  // Increment affiliate click count locally
  aff.total_clicks += 1;
  const updatedAffiliates = affiliates.map(a => a.id === aff.id ? aff : a);
  setLocal(STORAGE_KEYS.AFFILIATES, updatedAffiliates);

  // Sync to Supabase if active
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('affiliate_clicks').insert({
        affiliate_id: aff.id,
        product_id: params.productId || null,
        source_channel: params.sourceChannel || 'Direct',
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
        referer: typeof document !== 'undefined' ? document.referrer : '',
      });
      await supabase.from('affiliates').update({ total_clicks: aff.total_clicks }).eq('id', aff.id);
    } catch (e) {
      console.warn("Supabase recordAffiliateClick failed", e);
    }
  }
}

export async function fetchAffiliateClicks(affiliateId: string): Promise<AffiliateClick[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('affiliate_clicks')
        .select('*')
        .eq('affiliate_id', affiliateId)
        .order('created_at', { ascending: false });
      if (!error && data) return data;
    } catch (e) {
      console.warn("Supabase fetchAffiliateClicks failed", e);
    }
  }
  const clicks = getLocal<AffiliateClick[]>(STORAGE_KEYS.CLICKS, []);
  return clicks.filter(c => c.affiliate_id === affiliateId);
}

// ==========================================
// ORDERS & TRANSACTIONS SERVICE
// ==========================================
export async function fetchOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*, product:products(*), affiliate:affiliates(*, profile:profiles(*))')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase fetchOrders failed", e);
    }
  }

  const orders = getLocal<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  const products = await fetchProducts();
  const affiliates = await fetchAffiliates();

  return orders.map(ord => ({
    ...ord,
    product: products.find(p => p.id === ord.product_id),
    affiliate: affiliates.find(a => a.id === ord.affiliate_id)
  }));
}

export async function verifyOrder(orderId: string, status: 'verified' | 'completed' | 'cancelled', note?: string): Promise<Order> {
  const orders = await fetchOrders();
  const order = orders.find(o => o.id === orderId);
  if (!order) throw new Error("Order not found");

  order.status = status;
  if (note) order.verification_note = note;
  order.updated_at = new Date().toISOString();

  setLocal(STORAGE_KEYS.ORDERS, orders);

  // Sync to Supabase
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('orders')
        .update({ status, verification_note: note, updated_at: new Date().toISOString() })
        .eq('id', orderId);
    } catch (e) {
      console.warn("Supabase order update failed", e);
    }
  }

  // If verified or completed, update affiliate commissions
  if ((status === 'verified' || status === 'completed') && order.affiliate_id) {
    const affiliates = await fetchAffiliates();
    const aff = affiliates.find(a => a.id === order.affiliate_id);
    if (aff && order.product) {
      const commAmount = Math.round((order.amount * order.product.commission_rate) / 100);
      
      // Update affiliate balances
      aff.total_orders += 1;
      aff.total_commission += commAmount;
      aff.approved_commission += commAmount;
      aff.available_balance += commAmount;
      
      setLocal(STORAGE_KEYS.AFFILIATES, affiliates);

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from('affiliates').update({
            total_orders: aff.total_orders,
            total_commission: aff.total_commission,
            approved_commission: aff.approved_commission,
            available_balance: aff.available_balance
          }).eq('id', aff.id);
        } catch (e) {
          console.warn("Supabase affiliate balance update failed", e);
        }
      }

      // Create commission record
      const commissions = getLocal<Commission[]>(STORAGE_KEYS.COMMISSIONS, []);
      const newComm: Commission = {
        id: `com-${Date.now()}`,
        affiliate_id: aff.id,
        order_id: order.id,
        product_id: order.product_id,
        amount: commAmount,
        rate: order.product.commission_rate,
        status: 'approved',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      commissions.push(newComm);
      setLocal(STORAGE_KEYS.COMMISSIONS, commissions);

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from('commissions').insert({
            affiliate_id: aff.id,
            order_id: order.id,
            product_id: order.product_id,
            amount: commAmount,
            rate: order.product.commission_rate,
            status: 'approved'
          });
        } catch (e) {
          console.warn("Supabase commission insert failed", e);
        }
      }

      // Notify affiliate
      await addNotification({
        user_id: aff.user_id,
        title: "Komisi Baru Diterima! 🌸",
        message: `Pesanan #${order.order_number} telah diverifikasi. Komisi sebesar Rp ${commAmount.toLocaleString('id-ID')} masuk ke saldo Anda.`,
        type: "commission",
        is_read: false,
        link: "/dashboard/affiliate/commission"
      });
    }
  }

  return order;
}

// ==========================================
// WITHDRAWALS SERVICE
// ==========================================
export async function fetchWithdrawals(): Promise<Withdrawal[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('withdrawals')
        .select('*, affiliate:affiliates(*, profile:profiles(*))')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase fetchWithdrawals failed", e);
    }
  }

  const withdrawals = getLocal<Withdrawal[]>(STORAGE_KEYS.WITHDRAWALS, initialWithdrawals);
  const affiliates = await fetchAffiliates();

  return withdrawals.map(w => ({
    ...w,
    affiliate: affiliates.find(a => a.id === w.affiliate_id)
  }));
}

export async function requestWithdrawal(params: {
  affiliateId: string;
  amount: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
}): Promise<Withdrawal> {
  const affiliates = await fetchAffiliates();
  const aff = affiliates.find(a => a.id === params.affiliateId);
  if (!aff) throw new Error("Affiliate not found");
  if (aff.available_balance < params.amount) {
    throw new Error("Saldo tidak mencukupi untuk melakukan penarikan");
  }

  // Deduct available balance
  aff.available_balance -= params.amount;
  aff.pending_commission += params.amount;
  setLocal(STORAGE_KEYS.AFFILIATES, affiliates);

  const withdrawals = getLocal<Withdrawal[]>(STORAGE_KEYS.WITHDRAWALS, initialWithdrawals);
  const newWithdrawal: Withdrawal = {
    id: `wtd-${Date.now()}`,
    affiliate_id: params.affiliateId,
    amount: params.amount,
    bank_name: params.bankName,
    bank_account_number: params.accountNumber,
    bank_account_name: params.accountName,
    status: 'pending',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  withdrawals.unshift(newWithdrawal);
  setLocal(STORAGE_KEYS.WITHDRAWALS, withdrawals);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('withdrawals').insert({
        affiliate_id: params.affiliateId,
        amount: params.amount,
        bank_name: params.bankName,
        bank_account_number: params.accountNumber,
        bank_account_name: params.accountName,
        status: 'pending'
      });
      await supabase.from('affiliates').update({
        available_balance: aff.available_balance,
        pending_commission: aff.pending_commission
      }).eq('id', aff.id);
    } catch (e) {
      console.warn("Supabase withdrawal request failed", e);
    }
  }

  return newWithdrawal;
}

export async function processWithdrawal(
  withdrawalId: string, 
  status: 'approved' | 'rejected', 
  proofUrl?: string, 
  adminNote?: string
): Promise<Withdrawal> {
  const withdrawals = await fetchWithdrawals();
  const wtd = withdrawals.find(w => w.id === withdrawalId);
  if (!wtd) throw new Error("Withdrawal not found");

  wtd.status = status;
  if (proofUrl) wtd.proof_image_url = proofUrl;
  if (adminNote) wtd.admin_note = adminNote;
  wtd.updated_at = new Date().toISOString();

  setLocal(STORAGE_KEYS.WITHDRAWALS, withdrawals);

  const affiliates = await fetchAffiliates();
  const aff = affiliates.find(a => a.id === wtd.affiliate_id);

  if (aff) {
    if (status === 'rejected') {
      // Refund balance
      aff.available_balance += wtd.amount;
      aff.pending_commission -= wtd.amount;
    } else {
      aff.pending_commission = Math.max(0, aff.pending_commission - wtd.amount);
    }
    setLocal(STORAGE_KEYS.AFFILIATES, affiliates);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('withdrawals').update({
          status,
          proof_image_url: proofUrl,
          admin_note: adminNote,
          updated_at: new Date().toISOString()
        }).eq('id', withdrawalId);

        await supabase.from('affiliates').update({
          available_balance: aff.available_balance,
          pending_commission: aff.pending_commission
        }).eq('id', aff.id);
      } catch (e) {
        console.warn("Supabase withdrawal update failed", e);
      }
    }

    await addNotification({
      user_id: aff.user_id,
      title: status === 'approved' ? "Pencairan Dana Berhasil! 💸" : "Pengajuan Pencairan Ditolak",
      message: status === 'approved'
        ? `Penarikan Rp ${wtd.amount.toLocaleString('id-ID')} ke rekening ${wtd.bank_name} telah ditransfer.`
        : `Penarikan dana ditolak: ${adminNote || 'Silakan periksa nomor rekening Anda'}. Saldo telah dikembalikan.`,
      type: "withdrawal",
      is_read: false,
      link: "/dashboard/affiliate/withdrawal"
    });
  }

  return wtd;
}

// ==========================================
// NOTIFICATIONS SERVICE
// ==========================================
export async function fetchNotifications(userId: string): Promise<Notification[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase fetchNotifications failed", e);
    }
  }

  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  return notifs.filter(n => n.user_id === userId);
}

export async function addNotification(notif: Omit<Notification, "id" | "created_at">): Promise<Notification> {
  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  const created: Notification = {
    ...notif,
    id: `notif-${Date.now()}`,
    created_at: new Date().toISOString()
  };
  notifs.unshift(created);
  setLocal(STORAGE_KEYS.NOTIFICATIONS, notifs);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('notifications').insert({
        user_id: notif.user_id,
        title: notif.title,
        message: notif.message,
        type: notif.type,
        is_read: notif.is_read || false,
        link: notif.link
      });
    } catch (e) {
      console.warn("Supabase addNotification failed", e);
    }
  }

  return created;
}

export async function markNotificationAsRead(id: string): Promise<void> {
  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  const updated = notifs.map(n => n.id === id ? { ...n, is_read: true } : n);
  setLocal(STORAGE_KEYS.NOTIFICATIONS, updated);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('notifications').update({ is_read: true }).eq('id', id);
    } catch (e) {
      console.warn("Supabase markNotificationAsRead failed", e);
    }
  }
}

// ==========================================
// REVIEWS SERVICE
// ==========================================
export async function fetchReviews(productId: string): Promise<Review[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn("Supabase fetchReviews failed", e);
    }
  }

  const reviews = getLocal<Review[]>(STORAGE_KEYS.REVIEWS, initialReviews);
  return reviews.filter(r => r.product_id === productId);
}

export async function addReview(review: Omit<Review, "id" | "created_at">): Promise<Review> {
  const reviews = getLocal<Review[]>(STORAGE_KEYS.REVIEWS, initialReviews);
  const created: Review = {
    ...review,
    id: `rev-${Date.now()}`,
    created_at: new Date().toISOString()
  };
  reviews.unshift(created);
  setLocal(STORAGE_KEYS.REVIEWS, reviews);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('reviews').insert({
        product_id: review.product_id,
        user_name: review.user_name,
        user_avatar: review.user_avatar,
        rating: review.rating,
        comment: review.comment
      });
    } catch (e) {
      console.warn("Supabase addReview failed", e);
    }
  }

  return created;
}

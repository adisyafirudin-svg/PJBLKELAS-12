import {
  Affiliate,
  AffiliateClick,
  Category,
  Notification,
  Order,
  Product,
  Profile,
  Review,
  Withdrawal,
} from "@/types/database";
import {
  initialAffiliates,
  initialCategories,
  initialNotifications,
  initialOrders,
  initialProducts,
  initialProfiles,
  initialReviews,
  initialWithdrawals,
} from "@/data/mockData";

const STORAGE_KEYS = {
  PRODUCTS: "ootdgrils_products",
  CATEGORIES: "ootdgrils_categories",
  AFFILIATES: "ootdgrils_affiliates",
  PROFILES: "ootdgrils_profiles",
  ORDERS: "ootdgrils_orders",
  WITHDRAWALS: "ootdgrils_withdrawals",
  CLICKS: "ootdgrils_clicks",
  NOTIFICATIONS: "ootdgrils_notifications",
  REVIEWS: "ootdgrils_reviews",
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

function setLocal<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save to localStorage", e);
  }
}

async function apiGet<T>(path: string): Promise<{ ok: boolean; data?: T }> {
  if (typeof window === "undefined") return { ok: false };
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) return { ok: false };
    const json = await res.json();
    return { ok: true, data: json.data };
  } catch {
    return { ok: false };
  }
}

async function apiPost<T>(action: string, payload: any): Promise<{ ok: boolean; data?: T; error?: string }> {
  if (typeof window === "undefined") return { ok: false };
  try {
    const res = await fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
    const json = await res.json();
    if (!res.ok) {
      return { ok: false, error: json.error };
    }
    return { ok: true, data: json.data };
  } catch {
    return { ok: false };
  }
}

// ==========================================
// 1. PRODUCTS & CATEGORIES
// ==========================================

export async function fetchProducts(): Promise<Product[]> {
  const remote = await apiGet<Product[]>("/api/data?collection=products");
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  const categories = getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
  return products.map((p) => ({
    ...p,
    category: categories.find((c) => c.id === p.category_id),
  }));
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const remote = await apiGet<Product | null>(
    `/api/data?collection=products&slug=${encodeURIComponent(slug)}`
  );
  if (remote.ok) {
    return remote.data || null;
  }
  const products = await fetchProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function saveProduct(product: Partial<Product>): Promise<Product> {
  const remote = await apiPost<Product>("saveProduct", product);
  if (remote.ok && remote.data) {
    return remote.data;
  }

  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  const now = new Date().toISOString();

  if (product.id) {
    const updated = products.map((p) =>
      p.id === product.id ? { ...p, ...product, updated_at: now } : p
    );
    setLocal(STORAGE_KEYS.PRODUCTS, updated);
    return updated.find((p) => p.id === product.id)!;
  } else {
    const newId = `prod-${Date.now()}`;
    const slug = (product.name || "produk")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const newProduct: Product = {
      id: newId,
      category_id: product.category_id || "cat-4",
      name: product.name || "Produk Baru",
      slug,
      description: product.description || "",
      price: Number(product.price) || 0,
      discount_price: product.discount_price ? Number(product.discount_price) : undefined,
      commission_rate: Number(product.commission_rate) || 10,
      images: product.images || [
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
      ],
      sizes: product.sizes || ["S", "M", "L"],
      colors: product.colors || ["Dusty Rose", "Soft Pink"],
      marketplace_url: product.marketplace_url || "https://vt.tiktok.com/ZSjX9xEXAMPLE/",
      marketplace_platform: product.marketplace_platform || "TikTok Shop",
      rating: 5.0,
      reviews_count: 0,
      is_featured: product.is_featured ?? false,
      is_trending: product.is_trending ?? false,
      is_new_arrival: product.is_new_arrival ?? true,
      status: product.status || "active",
      stock: Number(product.stock) ?? 50,
      created_at: now,
      updated_at: now,
    };
    const updated = [newProduct, ...products];
    setLocal(STORAGE_KEYS.PRODUCTS, updated);
    return newProduct;
  }
}

export async function removeProduct(id: string): Promise<boolean> {
  if (typeof window !== "undefined") {
    try {
      const res = await fetch(
        `/api/data?collection=products&id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (res.ok) return true;
    } catch {
      // fallback to local
    }
  }
  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  const filtered = products.filter((p) => p.id !== id);
  setLocal(STORAGE_KEYS.PRODUCTS, filtered);
  return true;
}

export async function fetchCategories(): Promise<Category[]> {
  const remote = await apiGet<Category[]>("/api/data?collection=categories");
  if (remote.ok && remote.data && remote.data.length > 0) {
    return remote.data;
  }
  return getLocal<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
}

// ==========================================
// 2. AFFILIATES & APPROVALS
// ==========================================

export async function fetchAffiliates(): Promise<Affiliate[]> {
  const remote = await apiGet<Affiliate[]>("/api/data?collection=affiliates");
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  const profiles = getLocal<Profile[]>(STORAGE_KEYS.PROFILES, initialProfiles);
  return affiliates.map((a) => ({
    ...a,
    profile: profiles.find((p) => p.id === a.user_id),
  }));
}

export async function fetchAffiliateByUserId(userId: string): Promise<Affiliate | null> {
  const remote = await apiGet<Affiliate | null>(
    `/api/data?collection=affiliates&userId=${encodeURIComponent(userId)}`
  );
  if (remote.ok) {
    return remote.data || null;
  }
  const affiliates = await fetchAffiliates();
  return affiliates.find((a) => a.user_id === userId) || null;
}

export async function updateAffiliateStatus(
  affiliateId: string,
  status: "approved" | "rejected" | "inactive"
): Promise<Affiliate> {
  const remote = await apiPost<Affiliate>("updateAffiliateStatus", { affiliateId, status });
  if (remote.ok && remote.data) {
    return remote.data;
  }

  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  const updated = affiliates.map((a) =>
    a.id === affiliateId ? { ...a, status, updated_at: new Date().toISOString() } : a
  );
  setLocal(STORAGE_KEYS.AFFILIATES, updated);
  return updated.find((a) => a.id === affiliateId)!;
}

// ==========================================
// 3. CLICK TRACKING
// ==========================================

export async function recordAffiliateClick(params: {
  affiliateCode: string;
  productId?: string;
  sourceChannel: "Instagram" | "Shopee Live" | "TikTok Live" | "Facebook" | "Direct";
}): Promise<AffiliateClick | null> {
  // Server-side direct MongoDB execution (used by /api/track-click)
  if (typeof window === "undefined") {
    try {
      const { getDb, isMongoConfigured } = await import("./mongodb");
      if (isMongoConfigured()) {
        const db = await getDb();
        const aff = await db
          .collection("affiliates")
          .findOne({ referral_code: params.affiliateCode });
        if (!aff) return null;
        const now = new Date().toISOString();
        const newClick: AffiliateClick = {
          id: `clk-${Date.now()}`,
          affiliate_id: aff.id,
          link_id: `lnk-${params.productId || "general"}`,
          product_id: params.productId,
          source_channel: params.sourceChannel,
          created_at: now,
        };
        await db.collection("affiliate_clicks").insertOne({ ...newClick });
        await db
          .collection("affiliates")
          .updateOne({ id: aff.id }, { $inc: { total_clicks: 1 }, $set: { updated_at: now } });
        return newClick;
      }
    } catch {
      return null;
    }
    return null;
  }

  const remote = await apiPost<AffiliateClick | null>("recordAffiliateClick", params);
  if (remote.ok) {
    return remote.data || null;
  }

  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  const targetAff = affiliates.find((a) => a.referral_code === params.affiliateCode);
  if (!targetAff) return null;

  const newClick: AffiliateClick = {
    id: `clk-${Date.now()}`,
    affiliate_id: targetAff.id,
    link_id: `lnk-${params.productId || "general"}`,
    product_id: params.productId,
    source_channel: params.sourceChannel,
    created_at: new Date().toISOString(),
  };

  const clicks = getLocal<AffiliateClick[]>(STORAGE_KEYS.CLICKS, []);
  setLocal(STORAGE_KEYS.CLICKS, [newClick, ...clicks]);

  const updatedAffs = affiliates.map((a) =>
    a.id === targetAff.id ? { ...a, total_clicks: a.total_clicks + 1 } : a
  );
  setLocal(STORAGE_KEYS.AFFILIATES, updatedAffs);

  return newClick;
}

export async function fetchAffiliateClicks(affiliateId: string): Promise<AffiliateClick[]> {
  const remote = await apiGet<AffiliateClick[]>(
    `/api/data?collection=affiliate_clicks&affiliateId=${encodeURIComponent(affiliateId)}`
  );
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const clicks = getLocal<AffiliateClick[]>(STORAGE_KEYS.CLICKS, []);
  return clicks.filter((c) => c.affiliate_id === affiliateId);
}

// ==========================================
// 4. ORDERS & COMMISSIONS
// ==========================================

export async function fetchOrders(): Promise<Order[]> {
  const remote = await apiGet<Order[]>("/api/data?collection=orders");
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const orders = getLocal<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);

  return orders.map((o) => ({
    ...o,
    product: products.find((p) => p.id === o.product_id),
    affiliate: affiliates.find((a) => a.id === o.affiliate_id),
  }));
}

export async function verifyOrder(
  orderId: string,
  status: "verified" | "completed" | "cancelled",
  note?: string
): Promise<Order> {
  // Server-side direct MongoDB execution (used by /api/orders/verify)
  if (typeof window === "undefined") {
    const { getDb, isMongoConfigured } = await import("./mongodb");
    if (isMongoConfigured()) {
      const db = await getDb();
      const order = await db.collection("orders").findOne({ id: orderId });
      if (!order) throw new Error("Order not found");
      const now = new Date().toISOString();
      const prevStatus = order.status;
      await db
        .collection("orders")
        .updateOne({ id: orderId }, { $set: { status, verification_note: note, updated_at: now } });

      if (
        (status === "verified" || status === "completed") &&
        prevStatus === "pending" &&
        order.affiliate_id
      ) {
        const product = await db.collection("products").findOne({ id: order.product_id });
        const rate = product ? product.commission_rate : 10;
        const commissionAmount = Math.round((order.amount * rate) / 100);
        await db.collection("affiliates").updateOne(
          { id: order.affiliate_id },
          {
            $inc: {
              total_orders: 1,
              total_commission: commissionAmount,
              approved_commission: commissionAmount,
              available_balance: commissionAmount,
            },
            $set: { updated_at: now },
          }
        );
        await db.collection("commissions").insertOne({
          id: `comm-${Date.now()}`,
          affiliate_id: order.affiliate_id,
          order_id: order.id,
          product_name: product?.name || "Fashion Item",
          order_amount: order.amount,
          commission_rate: rate,
          commission_amount: commissionAmount,
          status: "approved",
          created_at: now,
        });
      }
      const updated = await db.collection("orders").findOne({ id: orderId });
      const { _id, ...clean } = updated as any;
      return clean as Order;
    }
  }

  const remote = await apiPost<Order>("verifyOrder", { orderId, status, note });
  if (remote.ok && remote.data) {
    return remote.data;
  }

  const orders = getLocal<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  const targetOrder = orders.find((o) => o.id === orderId);
  if (!targetOrder) throw new Error("Order not found");

  const prevStatus = targetOrder.status;
  const now = new Date().toISOString();

  const updatedOrders = orders.map((o) =>
    o.id === orderId ? { ...o, status, verification_note: note, updated_at: now } : o
  );
  setLocal(STORAGE_KEYS.ORDERS, updatedOrders);

  if (
    (status === "verified" || status === "completed") &&
    prevStatus === "pending" &&
    targetOrder.affiliate_id
  ) {
    const products = getLocal<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
    const product = products.find((p) => p.id === targetOrder.product_id);
    const rate = product ? product.commission_rate : 10;
    const commissionAmount = Math.round((targetOrder.amount * rate) / 100);

    const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
    const updatedAffs = affiliates.map((a) => {
      if (a.id === targetOrder.affiliate_id) {
        return {
          ...a,
          total_orders: a.total_orders + 1,
          total_commission: a.total_commission + commissionAmount,
          approved_commission: a.approved_commission + commissionAmount,
          available_balance: a.available_balance + commissionAmount,
          updated_at: now,
        };
      }
      return a;
    });
    setLocal(STORAGE_KEYS.AFFILIATES, updatedAffs);
  }

  return updatedOrders.find((o) => o.id === orderId)!;
}

// ==========================================
// 5. WITHDRAWALS
// ==========================================

export async function fetchWithdrawals(): Promise<Withdrawal[]> {
  const remote = await apiGet<Withdrawal[]>("/api/data?collection=withdrawals");
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const withdrawals = getLocal<Withdrawal[]>(STORAGE_KEYS.WITHDRAWALS, initialWithdrawals);
  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  return withdrawals.map((w) => ({
    ...w,
    affiliate: affiliates.find((a) => a.id === w.affiliate_id),
  }));
}

export async function requestWithdrawal(params: {
  affiliateId: string;
  amount: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
}): Promise<Withdrawal> {
  const remote = await apiPost<Withdrawal>("requestWithdrawal", params);
  if (remote.error) {
    throw new Error(remote.error);
  }
  if (remote.ok && remote.data) {
    return remote.data;
  }

  const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
  const targetAff = affiliates.find((a) => a.id === params.affiliateId);
  if (!targetAff || targetAff.available_balance < params.amount) {
    throw new Error("Saldo tidak mencukupi");
  }

  const now = new Date().toISOString();
  const newWd: Withdrawal = {
    id: `wd-${Date.now()}`,
    affiliate_id: params.affiliateId,
    amount: params.amount,
    bank_name: params.bankName,
    bank_account_number: params.accountNumber,
    bank_account_name: params.accountName,
    status: "pending",
    created_at: now,
    updated_at: now,
  };

  const withdrawals = getLocal<Withdrawal[]>(STORAGE_KEYS.WITHDRAWALS, initialWithdrawals);
  setLocal(STORAGE_KEYS.WITHDRAWALS, [newWd, ...withdrawals]);

  const updatedAffs = affiliates.map((a) =>
    a.id === params.affiliateId
      ? { ...a, available_balance: a.available_balance - params.amount, updated_at: now }
      : a
  );
  setLocal(STORAGE_KEYS.AFFILIATES, updatedAffs);

  return newWd;
}

export async function processWithdrawal(
  withdrawalId: string,
  status: "approved" | "rejected",
  proofUrl?: string,
  adminNote?: string
): Promise<Withdrawal> {
  const remote = await apiPost<Withdrawal>("processWithdrawal", {
    withdrawalId,
    status,
    proofUrl,
    adminNote,
  });
  if (remote.ok && remote.data) {
    return remote.data;
  }

  const withdrawals = getLocal<Withdrawal[]>(STORAGE_KEYS.WITHDRAWALS, initialWithdrawals);
  const targetWd = withdrawals.find((w) => w.id === withdrawalId);
  if (!targetWd) throw new Error("Withdrawal not found");

  const now = new Date().toISOString();
  const updated = withdrawals.map((w) =>
    w.id === withdrawalId
      ? { ...w, status, proof_image_url: proofUrl, admin_note: adminNote, updated_at: now }
      : w
  );
  setLocal(STORAGE_KEYS.WITHDRAWALS, updated);

  if (status === "rejected" && targetWd.status === "pending") {
    const affiliates = getLocal<Affiliate[]>(STORAGE_KEYS.AFFILIATES, initialAffiliates);
    const updatedAffs = affiliates.map((a) =>
      a.id === targetWd.affiliate_id
        ? { ...a, available_balance: a.available_balance + targetWd.amount }
        : a
    );
    setLocal(STORAGE_KEYS.AFFILIATES, updatedAffs);
  }

  return updated.find((w) => w.id === withdrawalId)!;
}

// ==========================================
// 6. NOTIFICATIONS & REVIEWS
// ==========================================

export async function fetchNotifications(userId: string): Promise<Notification[]> {
  const remote = await apiGet<Notification[]>(
    `/api/data?collection=notifications&userId=${encodeURIComponent(userId)}`
  );
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  return notifs.filter((n) => n.user_id === userId);
}

export async function addNotification(
  notif: Omit<Notification, "id" | "created_at">
): Promise<Notification> {
  const remote = await apiPost<Notification>("addNotification", notif);
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  const newNotif: Notification = {
    ...notif,
    id: `notif-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  setLocal(STORAGE_KEYS.NOTIFICATIONS, [newNotif, ...notifs]);
  return newNotif;
}

export async function markNotificationAsRead(id: string): Promise<void> {
  await apiPost("markNotificationAsRead", { id });
  const notifs = getLocal<Notification[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  const updated = notifs.map((n) => (n.id === id ? { ...n, is_read: true } : n));
  setLocal(STORAGE_KEYS.NOTIFICATIONS, updated);
}

export async function fetchReviews(productId: string): Promise<Review[]> {
  const remote = await apiGet<Review[]>(
    `/api/data?collection=reviews&productId=${encodeURIComponent(productId)}`
  );
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const reviews = getLocal<Review[]>(STORAGE_KEYS.REVIEWS, initialReviews);
  return reviews.filter((r) => r.product_id === productId);
}

export async function addReview(review: Omit<Review, "id" | "created_at">): Promise<Review> {
  const remote = await apiPost<Review>("addReview", review);
  if (remote.ok && remote.data) {
    return remote.data;
  }
  const reviews = getLocal<Review[]>(STORAGE_KEYS.REVIEWS, initialReviews);
  const newRev: Review = {
    ...review,
    id: `rev-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  setLocal(STORAGE_KEYS.REVIEWS, [newRev, ...reviews]);
  return newRev;
}

import { NextRequest, NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { initialCategories } from "@/data/mockData";

function stripMongoId<T extends Record<string, any>>(doc: T): Omit<T, "_id"> {
  const { _id, ...rest } = doc;
  return rest;
}

export async function GET(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ configured: false, data: [] }, { status: 503 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const collection = searchParams.get("collection");
    const slug = searchParams.get("slug");
    const userId = searchParams.get("userId");
    const affiliateId = searchParams.get("affiliateId");
    const productId = searchParams.get("productId");

    if (!collection) {
      return NextResponse.json({ error: "Missing collection" }, { status: 400 });
    }

    const db = await getDb();

    if (collection === "categories") {
      let docs = await db.collection("categories").find({}).sort({ name: 1 }).toArray();
      if (docs.length === 0) {
        // Seed the 8 default fashion categories on first run
        await db.collection("categories").insertMany(initialCategories.map((c) => ({ ...c })));
        docs = await db.collection("categories").find({}).sort({ name: 1 }).toArray();
      }
      return NextResponse.json({ data: docs.map(stripMongoId) });
    }

    if (collection === "products") {
      if (slug) {
        const prod = await db.collection("products").findOne({ slug });
        if (!prod) return NextResponse.json({ data: null });
        const cat = await db.collection("categories").findOne({ id: prod.category_id });
        return NextResponse.json({
          data: { ...stripMongoId(prod), category: cat ? stripMongoId(cat) : undefined },
        });
      }
      const docs = await db.collection("products").find({}).sort({ created_at: -1 }).toArray();
      const cats = await db.collection("categories").find({}).toArray();
      const catMap = new Map(cats.map((c) => [c.id, stripMongoId(c)]));
      const enriched = docs.map((p) => ({
        ...stripMongoId(p),
        category: catMap.get(p.category_id),
      }));
      return NextResponse.json({ data: enriched });
    }

    if (collection === "affiliates") {
      if (userId) {
        const aff = await db.collection("affiliates").findOne({ user_id: userId });
        if (!aff) return NextResponse.json({ data: null });
        const prof = await db.collection("profiles").findOne({ id: aff.user_id });
        const cleanProf = prof ? stripMongoId(prof) : undefined;
        if (cleanProf && "password_hash" in cleanProf) delete (cleanProf as any).password_hash;
        return NextResponse.json({
          data: { ...stripMongoId(aff), profile: cleanProf },
        });
      }
      const docs = await db.collection("affiliates").find({}).sort({ created_at: -1 }).toArray();
      const profs = await db.collection("profiles").find({}).toArray();
      const profMap = new Map(
        profs.map((p) => {
          const clean = stripMongoId(p);
          delete (clean as any).password_hash;
          return [p.id, clean];
        })
      );
      const enriched = docs.map((a) => ({
        ...stripMongoId(a),
        profile: profMap.get(a.user_id),
      }));
      return NextResponse.json({ data: enriched });
    }

    if (collection === "affiliate_clicks") {
      const filter = affiliateId ? { affiliate_id: affiliateId } : {};
      const docs = await db.collection("affiliate_clicks").find(filter).sort({ created_at: -1 }).toArray();
      return NextResponse.json({ data: docs.map(stripMongoId) });
    }

    if (collection === "orders") {
      const docs = await db.collection("orders").find({}).sort({ created_at: -1 }).toArray();
      const prods = await db.collection("products").find({}).toArray();
      const affs = await db.collection("affiliates").find({}).toArray();
      const prodMap = new Map(prods.map((p) => [p.id, stripMongoId(p)]));
      const affMap = new Map(affs.map((a) => [a.id, stripMongoId(a)]));
      const enriched = docs.map((o) => ({
        ...stripMongoId(o),
        product: prodMap.get(o.product_id),
        affiliate: o.affiliate_id ? affMap.get(o.affiliate_id) : undefined,
      }));
      return NextResponse.json({ data: enriched });
    }

    if (collection === "withdrawals") {
      const docs = await db.collection("withdrawals").find({}).sort({ created_at: -1 }).toArray();
      const affs = await db.collection("affiliates").find({}).toArray();
      const affMap = new Map(affs.map((a) => [a.id, stripMongoId(a)]));
      const enriched = docs.map((w) => ({
        ...stripMongoId(w),
        affiliate: affMap.get(w.affiliate_id),
      }));
      return NextResponse.json({ data: enriched });
    }

    if (collection === "notifications") {
      const filter = userId ? { user_id: userId } : {};
      const docs = await db.collection("notifications").find(filter).sort({ created_at: -1 }).toArray();
      return NextResponse.json({ data: docs.map(stripMongoId) });
    }

    if (collection === "reviews") {
      const filter = productId ? { product_id: productId } : {};
      const docs = await db.collection("reviews").find(filter).sort({ created_at: -1 }).toArray();
      return NextResponse.json({ data: docs.map(stripMongoId) });
    }

    return NextResponse.json({ error: "Unknown collection" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Database error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ configured: false }, { status: 503 });
  }

  try {
    const body = await req.json();
    const { action, payload } = body;
    const db = await getDb();
    const now = new Date().toISOString();

    if (action === "saveProduct") {
      const id = payload.id || `prod-${Date.now()}`;
      const slug =
        payload.slug ||
        String(payload.name || "produk")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      const doc = {
        id,
        category_id: payload.category_id || "cat-4",
        name: payload.name || "Produk Baru",
        slug,
        description: payload.description || "",
        price: Number(payload.price) || 0,
        discount_price: payload.discount_price ? Number(payload.discount_price) : undefined,
        commission_rate: Number(payload.commission_rate) || 10,
        images: payload.images || [
          "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
        ],
        sizes: payload.sizes || ["S", "M", "L"],
        colors: payload.colors || ["Dusty Rose", "Soft Pink"],
        marketplace_url: payload.marketplace_url || "https://vt.tiktok.com/ZSjX9xEXAMPLE/",
        marketplace_platform: payload.marketplace_platform || "TikTok Shop",
        rating: payload.rating || 5.0,
        reviews_count: payload.reviews_count || 0,
        is_featured: payload.is_featured ?? false,
        is_trending: payload.is_trending ?? false,
        is_new_arrival: payload.is_new_arrival ?? true,
        status: payload.status || "active",
        stock: Number(payload.stock) ?? 50,
        created_at: payload.created_at || now,
        updated_at: now,
      };

      await db.collection("products").updateOne({ id }, { $set: doc }, { upsert: true });
      return NextResponse.json({ data: doc });
    }

    if (action === "updateAffiliateStatus") {
      const { affiliateId, status } = payload;
      await db
        .collection("affiliates")
        .updateOne({ id: affiliateId }, { $set: { status, updated_at: now } });
      const updated = await db.collection("affiliates").findOne({ id: affiliateId });
      return NextResponse.json({ data: updated ? stripMongoId(updated) : null });
    }

    if (action === "recordAffiliateClick") {
      const { affiliateCode, productId, sourceChannel } = payload;
      const aff = await db.collection("affiliates").findOne({ referral_code: affiliateCode });
      if (!aff) return NextResponse.json({ data: null });

      const newClick = {
        id: `clk-${Date.now()}`,
        affiliate_id: aff.id,
        link_id: `lnk-${productId || "general"}`,
        product_id: productId,
        source_channel: sourceChannel || "Direct",
        created_at: now,
      };
      await db.collection("affiliate_clicks").insertOne({ ...newClick });
      await db.collection("affiliates").updateOne(
        { id: aff.id },
        { $inc: { total_clicks: 1 }, $set: { updated_at: now } }
      );
      return NextResponse.json({ data: newClick });
    }

    if (action === "verifyOrder") {
      const { orderId, status, note } = payload;
      const order = await db.collection("orders").findOne({ id: orderId });
      if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

      const prevStatus = order.status;
      await db.collection("orders").updateOne(
        { id: orderId },
        { $set: { status, verification_note: note, updated_at: now } }
      );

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
      return NextResponse.json({ data: updated ? stripMongoId(updated) : null });
    }

    if (action === "requestWithdrawal") {
      const { affiliateId, amount, bankName, accountNumber, accountName } = payload;
      const aff = await db.collection("affiliates").findOne({ id: affiliateId });
      if (!aff || aff.available_balance < amount) {
        return NextResponse.json({ error: "Saldo tidak mencukupi" }, { status: 400 });
      }

      const newWd = {
        id: `wd-${Date.now()}`,
        affiliate_id: affiliateId,
        amount,
        bank_name: bankName,
        bank_account_number: accountNumber,
        bank_account_name: accountName,
        status: "pending",
        created_at: now,
        updated_at: now,
      };
      await db.collection("withdrawals").insertOne({ ...newWd });
      await db.collection("affiliates").updateOne(
        { id: affiliateId },
        { $inc: { available_balance: -amount }, $set: { updated_at: now } }
      );
      return NextResponse.json({ data: newWd });
    }

    if (action === "processWithdrawal") {
      const { withdrawalId, status, proofUrl, adminNote } = payload;
      const wd = await db.collection("withdrawals").findOne({ id: withdrawalId });
      if (!wd) return NextResponse.json({ error: "Withdrawal not found" }, { status: 404 });

      await db.collection("withdrawals").updateOne(
        { id: withdrawalId },
        { $set: { status, proof_image_url: proofUrl, admin_note: adminNote, updated_at: now } }
      );

      if (status === "rejected" && wd.status === "pending") {
        await db.collection("affiliates").updateOne(
          { id: wd.affiliate_id },
          { $inc: { available_balance: wd.amount }, $set: { updated_at: now } }
        );
      }

      const updated = await db.collection("withdrawals").findOne({ id: withdrawalId });
      return NextResponse.json({ data: updated ? stripMongoId(updated) : null });
    }

    if (action === "addNotification") {
      const newNotif = {
        ...payload,
        id: `notif-${Date.now()}`,
        created_at: now,
      };
      await db.collection("notifications").insertOne({ ...newNotif });
      return NextResponse.json({ data: newNotif });
    }

    if (action === "markNotificationAsRead") {
      await db
        .collection("notifications")
        .updateOne({ id: payload.id }, { $set: { is_read: true } });
      return NextResponse.json({ success: true });
    }

    if (action === "addReview") {
      const newRev = {
        ...payload,
        id: `rev-${Date.now()}`,
        created_at: now,
      };
      await db.collection("reviews").insertOne({ ...newRev });
      return NextResponse.json({ data: newRev });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Database error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ configured: false }, { status: 503 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const collection = searchParams.get("collection");
    const id = searchParams.get("id");
    if (!collection || !id) {
      return NextResponse.json({ error: "Missing collection or id" }, { status: 400 });
    }

    const db = await getDb();
    await db.collection(collection).deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Delete error" }, { status: 500 });
  }
}

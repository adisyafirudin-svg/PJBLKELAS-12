import { NextRequest, NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import {
  hashPassword,
  signSessionToken,
  setSessionCookie,
} from "@/lib/authServer";

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI not configured", fallback: true },
      { status: 503 }
    );
  }

  try {
    const { email, fullName, username, whatsapp, bio, password } = await req.json();
    if (!email || !fullName || !username || !password) {
      return NextResponse.json(
        { error: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await db.collection("profiles").findOne({
      $or: [{ email: normalizedEmail }, { username: String(username).toLowerCase().trim() }],
    });

    if (existing) {
      return NextResponse.json(
        { error: "Email atau username sudah terdaftar" },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const userId = `user-${Date.now()}`;
    const password_hash = hashPassword(String(password));

    const newProfile = {
      id: userId,
      email: normalizedEmail,
      full_name: String(fullName).trim(),
      username: String(username).toLowerCase().trim(),
      role: "affiliate" as const,
      whatsapp: String(whatsapp || ""),
      bio: String(bio || ""),
      avatar_url:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      status: "active" as const,
      password_hash,
      created_at: now,
      updated_at: now,
    };

    const refCode = `OOTD-${String(username)
      .substring(0, 4)
      .toUpperCase()}${Math.floor(10 + Math.random() * 89)}`;

    const newAffiliate = {
      id: `aff-${Date.now()}`,
      user_id: userId,
      referral_code: refCode,
      tier: "Bronze" as const,
      status: "pending" as const,
      total_clicks: 0,
      total_orders: 0,
      total_commission: 0,
      pending_commission: 0,
      approved_commission: 0,
      available_balance: 0,
      created_at: now,
      updated_at: now,
    };

    await db.collection("profiles").insertOne({ ...newProfile });
    await db.collection("affiliates").insertOne({ ...newAffiliate });

    const { password_hash: _ph, ...safeProfile } = newProfile;

    const token = signSessionToken({ userId, role: "affiliate" });
    setSessionCookie(token);

    return NextResponse.json({ user: safeProfile, affiliate: newAffiliate });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal mendaftar" },
      { status: 500 }
    );
  }
}

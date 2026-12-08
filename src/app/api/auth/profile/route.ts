import { NextRequest, NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { getSessionFromCookies } from "@/lib/authServer";

export async function PATCH(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ fallback: true }, { status: 503 });
  }

  try {
    const session = getSessionFromCookies();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const updates = await req.json();
    const allowedFields = [
      "full_name",
      "username",
      "avatar_url",
      "whatsapp",
      "bio",
      "bank_name",
      "bank_account_number",
      "bank_account_name",
    ];
    const safeUpdate: Record<string, any> = { updated_at: new Date().toISOString() };
    for (const key of allowedFields) {
      if (updates[key] !== undefined) {
        safeUpdate[key] = updates[key];
      }
    }

    const db = await getDb();
    await db
      .collection("profiles")
      .updateOne({ id: session.userId }, { $set: safeUpdate });

    const updatedDoc = await db
      .collection("profiles")
      .findOne({ id: session.userId });
    if (!updatedDoc) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const { password_hash: _ph, _id: _mongoId, ...user } = updatedDoc;
    return NextResponse.json({ user });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal memperbarui profil" },
      { status: 500 }
    );
  }
}

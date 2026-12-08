import { NextRequest, NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { getSessionFromCookies, hashPassword } from "@/lib/authServer";

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ fallback: true }, { status: 503 });
  }

  try {
    const session = getSessionFromCookies();
    if (!session) {
      return NextResponse.json(
        { error: "Silakan login terlebih dahulu untuk mengatur ulang kata sandi" },
        { status: 401 }
      );
    }

    const { newPassword } = await req.json();
    if (!newPassword || String(newPassword).length < 6) {
      return NextResponse.json(
        { error: "Kata sandi baru minimal 6 karakter" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const password_hash = hashPassword(String(newPassword));
    await db.collection("profiles").updateOne(
      { id: session.userId },
      { $set: { password_hash, updated_at: new Date().toISOString() } }
    );

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal memperbarui kata sandi" },
      { status: 500 }
    );
  }
}

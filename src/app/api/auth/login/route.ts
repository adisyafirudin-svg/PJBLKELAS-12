import { NextRequest, NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import {
  verifyPassword,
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
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan kata sandi wajib diisi" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const profileDoc = await db
      .collection("profiles")
      .findOne({ email: String(email).toLowerCase() });

    if (!profileDoc || !profileDoc.password_hash) {
      return NextResponse.json(
        { error: "Email atau kata sandi salah" },
        { status: 401 }
      );
    }

    const valid = verifyPassword(String(password), String(profileDoc.password_hash));
    if (!valid) {
      return NextResponse.json(
        { error: "Email atau kata sandi salah" },
        { status: 401 }
      );
    }

    const { password_hash: _ph, _id: _mongoId, ...user } = profileDoc;

    let affiliate = null;
    if (user.role === "affiliate") {
      const affDoc = await db
        .collection("affiliates")
        .findOne({ user_id: user.id });
      if (affDoc) {
        const { _id: _affMongoId, ...cleanAff } = affDoc;
        affiliate = cleanAff;
      }
    }

    const token = signSessionToken({ userId: user.id, role: user.role });
    setSessionCookie(token);

    return NextResponse.json({ user, affiliate });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal login" },
      { status: 500 }
    );
  }
}

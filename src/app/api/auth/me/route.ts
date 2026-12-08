import { NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { getSessionFromCookies } from "@/lib/authServer";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ configured: false, user: null, affiliate: null });
  }

  try {
    const session = getSessionFromCookies();
    if (!session) {
      return NextResponse.json({ configured: true, user: null, affiliate: null });
    }

    const db = await getDb();
    const profileDoc = await db
      .collection("profiles")
      .findOne({ id: session.userId });

    if (!profileDoc) {
      return NextResponse.json({ configured: true, user: null, affiliate: null });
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

    return NextResponse.json({ configured: true, user, affiliate });
  } catch {
    return NextResponse.json({ configured: true, user: null, affiliate: null });
  }
}

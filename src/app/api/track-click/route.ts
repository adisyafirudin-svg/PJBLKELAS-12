import { NextRequest, NextResponse } from "next/server";
import { recordAffiliateClick } from "@/lib/dataStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { affiliateCode, productId, sourceChannel } = body;

    if (!affiliateCode) {
      return NextResponse.json({ error: "Affiliate code is required" }, { status: 400 });
    }

    await recordAffiliateClick({
      affiliateCode,
      productId,
      sourceChannel: sourceChannel || "Direct",
    });

    return NextResponse.json({ success: true, message: "Click recorded" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to record click" }, { status: 500 });
  }
}

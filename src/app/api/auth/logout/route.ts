import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/authServer";

export async function POST() {
  clearSessionCookie();
  return NextResponse.json({ success: true });
}

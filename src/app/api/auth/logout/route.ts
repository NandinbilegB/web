import { NextResponse } from "next/server";

const COOKIE_NAME = "tn_session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/", // MUST match login cookie path
    maxAge: 0, // or: expires: new Date(0)
    // domain: ".yourdomain.com", // <— only if you also set this on login
  });
  return res;
}

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import Order from "../../../models/Order";
import Trip from "../../../models/Trip";
import Company from "../../../models/Company";

const COOKIE = "tn_session";
const SECRET = process.env.JWT_SECRET || "dev-secret";

function bad(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

export async function POST(req: NextRequest) {
  try {
    // 1) Session check
    const token = cookies().get(COOKIE)?.value;
    if (!token) return bad("Unauthorized (no session)", 401);

    let payload: any;
    try {
      payload = jwt.verify(token, SECRET);
    } catch {
      return bad("Invalid session", 401);
    }

    // 2) Parse body safely
    let body: any = null;
    try {
      body = await req.json();
    } catch {
      return bad("Invalid JSON body");
    }

    const { tripId, companyId, userId, phone, additionalInfo } = body ?? {};
    if (!tripId || !companyId || !userId || !phone?.trim()) {
      return bad("Missing required fields (tripId, companyId, userId, phone)");
    }

    // 3) Prevent spoofing: session user must match posted userId
    if (String(payload.sub) !== String(userId)) {
      return bad("Invalid user (session mismatch)", 403);
    }

    // 4) Validate Mongo ObjectIds (avoids CastError 500)
    const isId = (v: any) =>
      typeof v === "string" && mongoose.isValidObjectId(v);
    if (!isId(tripId)) return bad("tripId is not a valid ObjectId");
    if (!isId(companyId)) return bad("companyId is not a valid ObjectId");
    if (!isId(userId)) return bad("userId is not a valid ObjectId");

    // 5) DB connect
    await connectToDatabase();

    // 6) Existence checks
    const [trip, company] = await Promise.all([
      Trip.findById(tripId),
      Company.findById(companyId),
    ]);
    if (!trip) return bad("Trip not found", 404);
    if (!company) return bad("Company not found", 404);

    // 7) Create order
    const order = await Order.create({
      trip: tripId,
      company: companyId,
      user: userId,
      phone: phone.trim(),
      additionalInfo: (additionalInfo ?? "").trim(),
      status: "pending",
    });

    return NextResponse.json(
      { ok: true, orderId: String(order._id) },
      { status: 201 }
    );
  } catch (e: any) {
    // Last-chance: surface the real error
    console.error("Order error:", e);
    return NextResponse.json(
      { message: e?.message || "Server error" },
      { status: 500 }
    );
  }
}

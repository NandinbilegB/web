import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectToDatabase from "@/lib/mongodb";
import User from "../../../models/User";
import Company from "../../../models/Company";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const COOKIE_NAME = "tn_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function POST(req: NextRequest) {
  try {
    const { email, password, role } = await req.json();

    if (!email || !password || !role) {
      return NextResponse.json(
        { message: "Имэйл, нууц үг болон хэрэглэгчийн төрөл шаардлагатай" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // (Optional) Block login if already logged in; require logout first.
    // Comment this block out if you prefer to allow switching.
    const existing = cookies().get(COOKIE_NAME)?.value;
    if (existing) {
      return NextResponse.json(
        {
          message:
            "Та аль хэдийн нэвтэрсэн байна. Түрүүлж гарах (logout) хийнэ үү.",
        },
        { status: 409 }
      );
    }

    // Find by role; ensure password field is selected if your schema uses select:false
    let userDoc: any | null = null;
    if (role === "company") {
      userDoc = await Company.findOne({ email }).select("+password");
    } else if (role === "tourist") {
      userDoc = await User.findOne({ email }).select("+password");
    } else {
      return NextResponse.json(
        { message: "Хэрэглэгчийн төрөл буруу байна" },
        { status: 400 }
      );
    }

    if (!userDoc) {
      return NextResponse.json(
        { message: "И-мэйл бүртгэлтэй хэрэглэгч олдсонгүй" },
        { status: 401 }
      );
    }

    if (!userDoc.password) {
      return NextResponse.json(
        { message: "Нууц үг бүртгэл дээр олдсонгүй. Бүртгэлээ шалгана уу." },
        { status: 500 }
      );
    }

    const ok = await bcrypt.compare(password, userDoc.password);
    if (!ok) {
      return NextResponse.json(
        { message: "Нууц үг буруу байна" },
        { status: 401 }
      );
    }

    // Build a minimal payload for the token
    const payload = {
      sub: String(userDoc._id),
      role,
      email: userDoc.email,
      name: userDoc.firstName || userDoc.companyName || userDoc.name || "",
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });

    // Set httpOnly cookie so JS can't read it
    const res = NextResponse.json({
      user: {
        _id: String(userDoc._id),
        role,
        email: userDoc.email,
        firstName: userDoc.firstName ?? undefined,
        companyName: userDoc.companyName ?? undefined,
        // add any NON-sensitive fields you want to expose
      },
      message: "Амжилттай",
    });

    res.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    });

    return res;
  } catch (error) {
    console.error("Login алдаа:", error);
    return NextResponse.json(
      { message: "Серверийн алдаа гарлаа" },
      { status: 500 }
    );
  }
}

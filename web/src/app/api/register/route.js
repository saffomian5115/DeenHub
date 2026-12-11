import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fail = (error, status) => NextResponse.json({ error }, { status });
const text = (value) => (typeof value === "string" ? value : "");

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = text(body?.name).trim();
  const email = text(body?.email).trim().toLowerCase();
  const password = text(body?.password);

  if (name.length < 2 || name.length > 60) return fail("Name must be 2 to 60 characters.", 400);
  if (!EMAIL_RE.test(email)) return fail("Enter a valid email address.", 400);
  // bcrypt sirf pehle 72 bytes parhta hai
  if (password.length < 8 || Buffer.byteLength(password) > 72) return fail("Password must be 8 to 72 characters.", 400);

  try {
    await connectDB();
    if (await User.exists({ email })) return fail("This email is already registered.", 409);

    // role body se kabhi nahi liya jata
    await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10), role: "user" });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) return fail("This email is already registered.", 409);
    console.error("Register fail:", error);
    return fail("Registration failed. Check that MongoDB is running.", 500);
  }
}

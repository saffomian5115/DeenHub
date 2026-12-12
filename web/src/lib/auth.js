import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { connectDB } from "./db.js";
import User from "../models/User.js";

export const authOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) return null;

        await connectDB();
        const user = await User.findOne({ email }).select("+passwordHash");
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) return null;
        // Blocked account: login page is error message is code se pehchanti hai
        if (user.blocked) throw new Error("ACCOUNT_BLOCKED");

        return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },
};

/** Logged-in user ka taaza record database se (role yahin se maana jata hai), warna null. */
export async function getUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  await connectDB();
  const user = await User.findById(session.user.id).lean();
  if (!user) return null;

  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role, blocked: !!user.blocked };
}

/**
 * Root layout ka gate: blocked user ko poori site se rok deta hai (purane session wale bhi).
 * DB na chale to site band na ho, is liye error par null.
 */
export async function getBlockedUser() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return null;

    await connectDB();
    const user = await User.findById(session.user.id).select("email blocked").lean();
    return user?.blocked ? { email: user.email } : null;
  } catch {
    return null;
  }
}

/** Pages ke liye: login na ho to /login pe bhej do. */
export async function requireUser(callbackUrl = "/") {
  const user = await getUser();
  if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  return user;
}

/** Admin pages ke liye. API routes me getUser() use karke 401/403 do. */
export async function requireAdmin(callbackUrl = "/admin") {
  const user = await requireUser(callbackUrl);
  if (user.role !== "admin") redirect("/");
  return user;
}

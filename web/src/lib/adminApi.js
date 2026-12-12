// Admin API routes ke common helpers (sirf /api/admin/* me use hote hain)
import { NextResponse } from "next/server";
import { getUser } from "./auth.js";

export const fail = (error, status = 400) => NextResponse.json({ error }, { status });

/** { user } agar admin hai, warna { error: Response } jo seedha return kar do */
export async function adminOrError() {
  const user = await getUser();
  if (!user) return { error: fail("Login required.", 401) };
  if (user.blocked) return { error: fail("Account blocked.", 403) };
  if (user.role !== "admin") return { error: fail("Admin only.", 403) };
  return { user };
}

export const readJson = (request) => request.json().catch(() => null);

/** Text field saaf karo. undefined = bheja hi nahi (undefined wapas), ghalat ho to null. */
export function cleanText(value, max = 20000) {
  if (value === undefined) return undefined;
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length <= max ? text : null;
}

/** Hadith number: 1 se 5 digits, aur zyada se zyada 2 decimal (jaise 12.2). Ghalat ho to null. */
export function cleanHadithNumber(value) {
  const text = String(value ?? "").trim();
  return /^\d{1,5}(\.\d{1,2})?$/.test(text) && Number(text) > 0 ? Number(text) : null;
}

export const cleanInt = (value, min, max) => {
  const number = Number(value);
  return Number.isInteger(number) && number >= min && number <= max ? number : null;
};

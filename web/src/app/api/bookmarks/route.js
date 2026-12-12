import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { parseKey } from "@/lib/keys";
import Bookmark from "@/models/Bookmark";
import Ayah from "@/models/Ayah";
import Hadith from "@/models/Hadith";
import Name from "@/models/Name";

const MODELS = { ayah: Ayah, hadith: Hadith, name: Name };
const fail = (error, status) => NextResponse.json({ error }, { status });

async function readItem(request) {
  const body = await request.json().catch(() => null);
  const type = body?.type;
  const key = body?.key;
  if (!Object.hasOwn(MODELS, type)) return null;
  const query = parseKey(type, key);
  return query ? { type, key, query } : null;
}

// getUser() database se connect bhi kar deta hai
export async function GET() {
  const user = await getUser();
  if (!user) return fail("Login required.", 401);
  if (user.blocked) return fail("Account blocked.", 403);

  const bookmarks = await Bookmark.find({ userId: user.id }).sort({ createdAt: -1 }).select("-_id type key createdAt").lean();
  return NextResponse.json({ bookmarks });
}

export async function POST(request) {
  const user = await getUser();
  if (!user) return fail("Login required.", 401);
  if (user.blocked) return fail("Account blocked.", 403);

  const item = await readItem(request);
  if (!item) return fail("Invalid bookmark.", 400);
  if (!(await MODELS[item.type].exists(item.query))) return fail("Content not found.", 404);

  const record = { userId: user.id, type: item.type, key: item.key };
  await Bookmark.updateOne(record, { $setOnInsert: record }, { upsert: true });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function DELETE(request) {
  const user = await getUser();
  if (!user) return fail("Login required.", 401);
  if (user.blocked) return fail("Account blocked.", 403);

  const item = await readItem(request);
  if (!item) return fail("Invalid bookmark.", 400);

  await Bookmark.deleteOne({ userId: user.id, type: item.type, key: item.key });
  return NextResponse.json({ ok: true });
}

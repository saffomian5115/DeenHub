import { NextResponse } from "next/server";
import { adminOrError, cleanInt, cleanText, fail, readJson } from "@/lib/adminApi";
import { buildSearch } from "@/lib/normalize";
import { scriptProblem } from "@/lib/script";
import Ayah from "@/models/Ayah";

// Quran ka Arabic text yahan se kabhi nahi badalta: sirf Urdu aur English tarjuma.
export async function PUT(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const surah = cleanInt(body.surah, 1, 114);
  const ayah = cleanInt(body.ayah, 1, 286);
  if (surah === null || ayah === null) return fail("Invalid surah or ayah number.");

  const urdu = cleanText(body.urdu);
  const english = cleanText(body.english);
  if (urdu === null || english === null) return fail("Translation must be text (up to 20000 characters).");
  const wrong = (urdu && scriptProblem("urdu", urdu)) || (english && scriptProblem("english", english));
  if (wrong) return fail(wrong);

  const current = await Ayah.findOne({ surah, ayah }).lean();
  if (!current) return fail("Ayah not found.", 404);

  const values = {};
  if (urdu !== undefined) values.urdu = urdu;
  if (english !== undefined) values.english = english;
  await Ayah.updateOne({ surah, ayah }, { $set: { ...values, ...buildSearch({ ...current, ...values }) } });
  return NextResponse.json({ ok: true });
}

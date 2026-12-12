import { NextResponse } from "next/server";
import { adminOrError, cleanInt, cleanText, fail, readJson } from "@/lib/adminApi";
import { buildSearch } from "@/lib/normalize";
import { scriptProblem } from "@/lib/script";
import { nameKey } from "@/lib/keys";
import Name from "@/models/Name";
import Bookmark from "@/models/Bookmark";

const FIELDS = ["arabic", "roman", "urdu", "english"];

/** Body se text fields: { values } ya { error } */
function readFields(body, { required }) {
  const values = {};
  for (const field of FIELDS) {
    const value = cleanText(body[field], 300);
    if (value === null) return { error: `${field} is not valid (text, up to 300 characters).` };
    const wrong = value === undefined ? null : scriptProblem(field, value);
    if (wrong) return { error: wrong };
    if (value !== undefined) values[field] = value;
  }
  if (required && (!values.arabic || !values.roman)) return { error: "Arabic and Roman name are required." };
  if ("arabic" in values && !values.arabic) return { error: "Arabic name cannot be empty." };
  if ("roman" in values && !values.roman) return { error: "Roman name cannot be empty." };
  return { values };
}

export async function POST(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const number = cleanInt(body.number, 1, 999);
  if (number === null) return fail("Number must be a whole number from 1 to 999.");
  const { values, error: problem } = readFields(body, { required: true });
  if (problem) return fail(problem);

  if (await Name.exists({ number })) return fail(`Name number ${number} already exists.`, 409);
  const doc = { english: "", urdu: "", ...values, number, audioStart: null, audioEnd: null };
  await Name.create({ ...doc, ...buildSearch(doc) });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function PUT(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const number = cleanInt(body.number, 1, 999);
  if (number === null) return fail("Invalid number.");
  const { values, error: problem } = readFields(body, { required: false });
  if (problem) return fail(problem);

  const current = await Name.findOne({ number }).lean();
  if (!current) return fail("Name not found.", 404);

  const merged = { ...current, ...values };
  await Name.updateOne({ number }, { $set: { ...values, ...buildSearch(merged) } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const number = cleanInt(((await readJson(request)) ?? {}).number, 1, 999);
  if (number === null) return fail("Invalid number.");

  const { deletedCount } = await Name.deleteOne({ number });
  if (!deletedCount) return fail("Name not found.", 404);
  await Bookmark.deleteMany({ type: "name", key: nameKey(number) }); // bookmarks bhi saaf
  return NextResponse.json({ ok: true });
}

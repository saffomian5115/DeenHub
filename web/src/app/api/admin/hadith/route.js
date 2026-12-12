import { NextResponse } from "next/server";
import { adminOrError, cleanHadithNumber, cleanInt, cleanText, fail, readJson } from "@/lib/adminApi";
import { getBook } from "@/lib/books";
import { hadithKey } from "@/lib/keys";
import { buildSearch } from "@/lib/normalize";
import { scriptProblem } from "@/lib/script";
import Hadith from "@/models/Hadith";
import Chapter from "@/models/Chapter";
import Book from "@/models/Book";
import Bookmark from "@/models/Bookmark";

const TEXTS = ["arabic", "urdu", "english"];

function readTexts(body) {
  const values = {};
  for (const field of TEXTS) {
    const value = cleanText(body[field]);
    if (value === null) return { error: `${field} must be text (up to 20000 characters).` };
    const wrong = value === undefined ? null : scriptProblem(field, value);
    if (wrong) return { error: wrong };
    if (value !== undefined) values[field] = value;
  }
  return { values };
}

/** { book, number } jo body me hai, ya { error } */
function readId(body) {
  const book = getBook(body.book)?.slug;
  const number = cleanHadithNumber(body.number);
  if (!book) return { error: "Choose a valid book." };
  if (number === null) return { error: "Enter a valid Hadith number (for example 5 or 12.2)." };
  return { book, number };
}

export async function POST(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const id = readId(body);
  if (id.error) return fail(id.error);
  const chapter = cleanInt(body.chapter, 0, 999);
  if (chapter === null) return fail("Chapter must be a whole number.");
  const { values, error: problem } = readTexts(body);
  if (problem) return fail(problem);
  if (!TEXTS.some((f) => values[f])) return fail("Enter the text in at least one language.");

  if (!(await Chapter.exists({ book: id.book, number: chapter }))) return fail(`Chapter ${chapter} does not exist in this book.`);
  if (await Hadith.exists({ book: id.book, number: id.number })) return fail("This Hadith number already exists in this book.", 409);

  const doc = { arabic: "", urdu: "", english: "", ...values, book: id.book, number: id.number, chapter, grades: [] };
  await Hadith.create({ ...doc, ...buildSearch(doc) });
  await Book.updateOne({ slug: id.book }, { $inc: { hadithCount: 1 } });
  await Chapter.updateOne({ book: id.book, number: chapter }, { $min: { firstHadith: id.number }, $max: { lastHadith: id.number } });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function PUT(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const body = (await readJson(request)) ?? {};
  const id = readId(body);
  if (id.error) return fail(id.error);
  const { values, error: problem } = readTexts(body);
  if (problem) return fail(problem);

  const current = await Hadith.findOne({ book: id.book, number: id.number }).lean();
  if (!current) return fail("Hadith not found.", 404);

  if (body.chapter !== undefined) {
    const chapter = cleanInt(body.chapter, 0, 999);
    if (chapter === null) return fail("Chapter must be a whole number.");
    if (chapter !== current.chapter) {
      if (!(await Chapter.exists({ book: id.book, number: chapter }))) return fail(`Chapter ${chapter} does not exist in this book.`);
      values.chapter = chapter;
    }
  }

  const merged = { ...current, ...values };
  if (!TEXTS.some((f) => merged[f])) return fail("A Hadith needs text in at least one language.");
  await Hadith.updateOne({ book: id.book, number: id.number }, { $set: { ...values, ...buildSearch(merged) } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request) {
  const { error } = await adminOrError();
  if (error) return error;

  const id = readId((await readJson(request)) ?? {});
  if (id.error) return fail(id.error);

  const { deletedCount } = await Hadith.deleteOne({ book: id.book, number: id.number });
  if (!deletedCount) return fail("Hadith not found.", 404);
  await Book.updateOne({ slug: id.book }, { $inc: { hadithCount: -1 } });
  await Bookmark.deleteMany({ type: "hadith", key: hadithKey(id.book, id.number) });
  return NextResponse.json({ ok: true });
}
